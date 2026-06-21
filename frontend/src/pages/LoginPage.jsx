import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { LockKeyhole, LogIn } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { extractApiError } from '../utils/formatters';

export default function LoginPage() {
  const { login, isAuthenticated, loading } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
      notify('Login realizado com sucesso.', 'success');
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (error) {
      notify(extractApiError(error), 'error');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.22),_transparent_40%),#020617] px-4 py-10 text-white">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.07] p-6 shadow-soft backdrop-blur sm:p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20">
            <LockKeyhole className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-black tracking-tight">Entrar no sistema</h1>
          <p className="mt-2 text-sm text-slate-400">Acesse com e-mail e senha para usar as rotas protegidas da API.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="E-mail" name="email" type="email" value={form.email} onChange={handleChange} placeholder="admin@admin.com" required />
          <Input label="Senha" name="password" type="password" value={form.password} onChange={handleChange} placeholder="Admin12345" required />
          <Button type="submit" className="w-full" disabled={loading}>
            <LogIn className="h-4 w-4" />
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>

        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-300">
          <p className="font-bold text-white">Usuário administrador padrão</p>
          <p className="mt-1">E-mail: <span className="font-mono text-cyan-200">admin@admin.com</span></p>
          <p>Senha: <span className="font-mono text-cyan-200">Admin12345</span></p>
        </div>

        <p className="mt-6 text-center text-sm text-slate-400">
          Ainda não tem conta?{' '}
          <Link to="/register" className="font-bold text-cyan-300 hover:text-cyan-200">Criar cadastro</Link>
        </p>
      </div>
    </div>
  );
}
