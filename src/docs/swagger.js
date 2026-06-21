const swaggerJsdoc = require('swagger-jsdoc');
const env = require('../config/env');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'P2 Fullstack API',
      version: '1.0.0',
      description: 'API acadêmica com Express, PostgreSQL, MongoDB, JWT, Swagger, Docker e testes de integração.'
    },
    servers: [{ url: env.apiBaseUrl }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
      },
      schemas: {
        Register: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'Ana Carolina' },
            email: { type: 'string', example: 'ana@email.com' },
            password: { type: 'string', example: 'Senha12345' }
          }
        },
        Login: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', example: 'admin@admin.com' },
            password: { type: 'string', example: 'Admin12345' }
          }
        },
        UserUpdate: {
          type: 'object',
          properties: {
            name: { type: 'string', example: 'Usuário Atualizado' },
            email: { type: 'string', example: 'usuario@email.com' },
            password: { type: 'string', example: 'NovaSenha123' },
            role: { type: 'string', enum: ['admin', 'user'], example: 'user' }
          }
        },
        Car: {
          type: 'object',
          required: ['modelo', 'marca', 'ano', 'cor', 'preco'],
          properties: {
            modelo: { type: 'string', example: 'Civic' },
            marca: { type: 'string', example: 'Honda' },
            ano: { type: 'integer', example: 2022 },
            cor: { type: 'string', example: 'Preto' },
            preco: { type: 'number', example: 120000 }
          }
        },
        Motorcycle: {
          type: 'object',
          required: ['modelo', 'marca', 'cilindradas', 'ano', 'preco'],
          properties: {
            modelo: { type: 'string', example: 'CB 500F' },
            marca: { type: 'string', example: 'Honda' },
            cilindradas: { type: 'integer', example: 500 },
            ano: { type: 'integer', example: 2023 },
            preco: { type: 'number', example: 42000 }
          }
        },
        ClothingBrand: {
          type: 'object',
          required: ['nome', 'segmento', 'paisOrigem', 'anoFundacao'],
          properties: {
            nome: { type: 'string', example: 'Glow Wear' },
            segmento: { type: 'string', example: 'Streetwear' },
            paisOrigem: { type: 'string', example: 'Brasil' },
            anoFundacao: { type: 'integer', example: 2020 },
            ativa: { type: 'boolean', example: true }
          }
        }
      }
    },
    security: [{ bearerAuth: [] }],
    paths: {
      '/health': { get: { security: [], tags: ['Health'], summary: 'Verifica se a API está online', responses: { 200: { description: 'API online' } } } },
      '/auth/register': { post: { security: [], tags: ['Auth'], summary: 'Cadastra usuário comum', requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Register' } } } }, responses: { 201: { description: 'Usuário criado' } } } },
      '/auth/login': { post: { security: [], tags: ['Auth'], summary: 'Realiza login e retorna JWT', requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Login' } } } }, responses: { 200: { description: 'Login realizado' }, 401: { description: 'Credenciais inválidas' } } } },
      '/users': { get: { tags: ['Users'], summary: 'Lista usuários - admin', responses: { 200: { description: 'Lista de usuários' }, 403: { description: 'Acesso negado' } } } },
      '/users/{id}': {
        get: { tags: ['Users'], summary: 'Busca usuário por ID - admin', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Usuário encontrado' }, 404: { description: 'Não encontrado' } } },
        put: { tags: ['Users'], summary: 'Atualiza usuário - admin', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/UserUpdate' } } } }, responses: { 200: { description: 'Usuário atualizado' } } },
        delete: { tags: ['Users'], summary: 'Remove usuário - admin', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Usuário removido' } } }
      }
    }
  },
  apis: []
};

const docs = swaggerJsdoc(options);

const resourcePaths = [
  ['cars', 'Cars', 'Car'],
  ['motorcycles', 'Motorcycles', 'Motorcycle'],
  ['clothing-brands', 'Clothing Brands', 'ClothingBrand']
];

for (const [path, tag, schema] of resourcePaths) {
  docs.paths[`/${path}`] = {
    post: { tags: [tag], summary: `Cria ${tag}`, requestBody: { required: true, content: { 'application/json': { schema: { $ref: `#/components/schemas/${schema}` } } } }, responses: { 201: { description: 'Criado com sucesso' }, 401: { description: 'Token não informado' } } },
    get: { tags: [tag], summary: `Lista ${tag}`, responses: { 200: { description: 'Listagem realizada' }, 401: { description: 'Token não informado' } } }
  };
  docs.paths[`/${path}/{id}`] = {
    get: { tags: [tag], summary: `Busca ${tag} por ID`, parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Encontrado' }, 404: { description: 'Não encontrado' } } },
    put: { tags: [tag], summary: `Atualiza ${tag}`, parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: `#/components/schemas/${schema}` } } } }, responses: { 200: { description: 'Atualizado' } } },
    delete: { tags: [tag], summary: `Remove ${tag}`, parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Removido' } } }
  };
}

module.exports = docs;
