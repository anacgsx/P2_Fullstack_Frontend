import { Link, Navigate, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { extractApiError } from '../utils/formatters';

export default function RegisterPage() {
  const { register, isAuthenticated, loading } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await register(form);
      notify('Cadastro criado e sessão iniciada.', 'success');
      navigate('/', { replace: true });
    } catch (error) {
      notify(extractApiError(error), 'error');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.20),_transparent_40%),#020617] px-4 py-10 text-white">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.07] p-6 shadow-soft backdrop-blur sm:p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20">
            <UserPlus className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-black tracking-tight">Criar conta</h1>
          <p className="mt-2 text-sm text-slate-400">O cadastro cria um usuário comum. O perfil admin é controlado pelo backend.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nome" name="name" value={form.name} onChange={handleChange} placeholder="Ana Carolina" minLength={3} required />
          <Input label="E-mail" name="email" type="email" value={form.email} onChange={handleChange} placeholder="ana@email.com" required />
          <Input label="Senha" name="password" type="password" value={form.password} onChange={handleChange} placeholder="Mínimo 8 caracteres" minLength={8} required />
          <Button type="submit" className="w-full" disabled={loading}>
            <UserPlus className="h-4 w-4" />
            {loading ? 'Criando...' : 'Cadastrar'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Já tem conta?{' '}
          <Link to="/login" className="font-bold text-cyan-300 hover:text-cyan-200">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
