import { Link } from 'react-router-dom';
import { Bike, Car, ShieldCheck, Shirt, Users, ServerCog } from 'lucide-react';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { useAuth } from '../context/AuthContext';

const cards = [
  {
    title: 'Carros',
    description: 'CRUD completo dos carros salvos no MongoDB.',
    to: '/cars',
    icon: Car
  },
  {
    title: 'Motos',
    description: 'Cadastro, edição, listagem e remoção de motos.',
    to: '/motorcycles',
    icon: Bike
  },
  {
    title: 'Marcas de roupa',
    description: 'Gerenciamento das marcas de roupa da API.',
    to: '/clothing-brands',
    icon: Shirt
  },
  {
    title: 'Usuários',
    description: 'Área administrativa protegida por perfil admin.',
    to: '/users',
    icon: Users,
    adminOnly: true
  }
];

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const visibleCards = cards.filter((card) => !card.adminOnly || isAdmin);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-soft backdrop-blur sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge variant={isAdmin ? 'admin' : 'user'}>{isAdmin ? 'Administrador' : 'Usuário comum'}</Badge>
            <h1 className="mt-4 max-w-3xl text-3xl font-black tracking-tight text-white sm:text-5xl">
              Frontend React integrado com a API P2 Fullstack.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Olá, {user?.name}. Use este painel para consumir rotas protegidas com JWT, navegar entre telas e executar os CRUDs conectados ao backend.
            </p>
          </div>
          <div className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5 text-cyan-100">
            <ServerCog className="mb-4 h-9 w-9" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">API configurada</p>
            <p className="mt-2 font-mono text-sm">{import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visibleCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.to} to={card.to} className="group block">
              <Card className="h-full transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.09]">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-200 transition group-hover:bg-cyan-400 group-hover:text-slate-950">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-black text-white">{card.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">{card.description}</p>
              </Card>
            </Link>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card>
          <ShieldCheck className="mb-4 h-8 w-8 text-emerald-300" />
          <h3 className="text-lg font-black">Autenticação JWT</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">O token retornado pela API é salvo no navegador e enviado em todas as requisições protegidas.</p>
        </Card>
        <Card>
          <Users className="mb-4 h-8 w-8 text-cyan-300" />
          <h3 className="text-lg font-black">Controle de acesso</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">A tela de usuários aparece somente para administradores, seguindo a autorização do backend.</p>
        </Card>
        <Card>
          <ServerCog className="mb-4 h-8 w-8 text-violet-300" />
          <h3 className="text-lg font-black">Docker primeiro</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">A entrega principal roda com Docker Compose, sem depender de npm manual como fluxo principal.</p>
        </Card>
      </section>
    </div>
  );
}
