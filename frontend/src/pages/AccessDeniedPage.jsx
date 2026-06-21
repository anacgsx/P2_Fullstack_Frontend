import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

export default function AccessDeniedPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <Card className="max-w-lg text-center">
        <ShieldAlert className="mx-auto mb-4 h-14 w-14 text-rose-300" />
        <h1 className="text-3xl font-black text-white">Acesso negado</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Esta área exige perfil administrador. Isso segue a regra de autorização implementada no backend.
        </p>
        <Link to="/" className="mt-6 inline-block">
          <Button>Voltar ao painel</Button>
        </Link>
      </Card>
    </div>
  );
}
