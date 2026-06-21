const request = require('supertest');
const app = require('../src/app');
const env = require('../src/config/env');

const loginAdmin = async () => {
  const response = await request(app)
    .post('/api/auth/login')
    .send({ email: env.admin.email, password: env.admin.password });
  expect(response.status).toBe(200);
  return response.body.token;
};

describe('Health e autenticação', () => {
  test('GET /api/health deve retornar status ok', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });

  test('POST /api/auth/register deve cadastrar usuário e retornar token', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Maria Teste', email: 'maria@teste.com', password: 'Senha12345' });

    expect(response.status).toBe(201);
    expect(response.body.user.email).toBe('maria@teste.com');
    expect(response.body.token).toBeDefined();
  });

  test('POST /api/auth/login deve autenticar usuário administrador', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: env.admin.email, password: env.admin.password });

    expect(response.status).toBe(200);
    expect(response.body.user.role).toBe('admin');
    expect(response.body.token).toBeDefined();
  });
});

describe('CRUD de usuários em PostgreSQL', () => {
  test('deve listar, buscar, atualizar e remover usuários com perfil admin', async () => {
    const token = await loginAdmin();

    const created = await request(app)
      .post('/api/auth/register')
      .send({ name: 'João Usuário', email: 'joao@teste.com', password: 'Senha12345' });
    expect(created.status).toBe(201);
    const userId = created.body.user.id;

    const list = await request(app).get('/api/users').set('Authorization', `Bearer ${token}`);
    expect(list.status).toBe(200);
    expect(Array.isArray(list.body)).toBe(true);

    const detail = await request(app).get(`/api/users/${userId}`).set('Authorization', `Bearer ${token}`);
    expect(detail.status).toBe(200);
    expect(detail.body.email).toBe('joao@teste.com');

    const updated = await request(app)
      .put(`/api/users/${userId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'João Atualizado', role: 'user' });
    expect(updated.status).toBe(200);
    expect(updated.body.name).toBe('João Atualizado');

    const removed = await request(app).delete(`/api/users/${userId}`).set('Authorization', `Bearer ${token}`);
    expect(removed.status).toBe(200);
  });

  test('deve bloquear acesso de usuário comum às rotas administrativas', async () => {
    const created = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Usuário Sem Admin', email: 'semadmin@teste.com', password: 'Senha12345' });

    const response = await request(app).get('/api/users').set('Authorization', `Bearer ${created.body.token}`);
    expect(response.status).toBe(403);
  });
});

const crudCases = [
  {
    name: 'carros',
    route: '/api/cars',
    payload: { modelo: 'Civic', marca: 'Honda', ano: 2022, cor: 'Preto', preco: 120000 },
    update: { modelo: 'Corolla', marca: 'Toyota', ano: 2023, cor: 'Prata', preco: 130000 },
    expectedField: 'modelo',
    expectedUpdate: 'Corolla'
  },
  {
    name: 'motos',
    route: '/api/motorcycles',
    payload: { modelo: 'CB 500F', marca: 'Honda', cilindradas: 500, ano: 2023, preco: 42000 },
    update: { modelo: 'MT-03', marca: 'Yamaha', cilindradas: 321, ano: 2024, preco: 35000 },
    expectedField: 'modelo',
    expectedUpdate: 'MT-03'
  },
  {
    name: 'marcas de roupa',
    route: '/api/clothing-brands',
    payload: { nome: 'Glow Wear', segmento: 'Streetwear', paisOrigem: 'Brasil', anoFundacao: 2020, ativa: true },
    update: { nome: 'Urban Glow', segmento: 'Casual', paisOrigem: 'Brasil', anoFundacao: 2021, ativa: true },
    expectedField: 'nome',
    expectedUpdate: 'Urban Glow'
  }
];

describe('CRUD NoSQL protegido por JWT', () => {
  test.each(crudCases)('deve criar, listar, buscar, atualizar e remover $name', async (item) => {
    const token = await loginAdmin();

    const noToken = await request(app).get(item.route);
    expect(noToken.status).toBe(401);

    const created = await request(app)
      .post(item.route)
      .set('Authorization', `Bearer ${token}`)
      .send(item.payload);
    expect(created.status).toBe(201);
    expect(created.body._id).toBeDefined();

    const list = await request(app).get(item.route).set('Authorization', `Bearer ${token}`);
    expect(list.status).toBe(200);
    expect(Array.isArray(list.body)).toBe(true);

    const detail = await request(app).get(`${item.route}/${created.body._id}`).set('Authorization', `Bearer ${token}`);
    expect(detail.status).toBe(200);
    expect(detail.body[item.expectedField]).toBe(item.payload[item.expectedField]);

    const updated = await request(app)
      .put(`${item.route}/${created.body._id}`)
      .set('Authorization', `Bearer ${token}`)
      .send(item.update);
    expect(updated.status).toBe(200);
    expect(updated.body[item.expectedField]).toBe(item.expectedUpdate);

    const removed = await request(app).delete(`${item.route}/${created.body._id}`).set('Authorization', `Bearer ${token}`);
    expect(removed.status).toBe(200);
  });
});
