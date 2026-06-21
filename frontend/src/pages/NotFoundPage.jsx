import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <Card className="max-w-lg text-center">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-cyan-300">404</p>
        <h1 className="mt-2 text-3xl font-black text-white">Página não encontrada</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">A rota acessada não existe na aplicação frontend.</p>
        <Link to="/" className="mt-6 inline-block"><Button>Voltar ao painel</Button></Link>
      </Card>
    </div>
  );
}
