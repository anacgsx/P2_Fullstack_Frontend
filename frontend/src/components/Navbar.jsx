import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Car, Menu, Shirt, Shield, Users, X, Bike, LayoutDashboard, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Button from './Button';
import Badge from './Badge';

const links = [
  { to: '/', label: 'Painel', icon: LayoutDashboard },
  { to: '/cars', label: 'Carros', icon: Car },
  { to: '/motorcycles', label: 'Motos', icon: Bike },
  { to: '/clothing-brands', label: 'Marcas', icon: Shirt },
  { to: '/users', label: 'Usuários', icon: Users, adminOnly: true }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const visibleLinks = links.filter((link) => !link.adminOnly || isAdmin);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20">
            <Shield className="h-5 w-5" />
          </span>
          <div>
            <p className="text-base font-black tracking-tight text-white">P2 Fullstack</p>
            <p className="text-xs font-medium text-slate-400">Frontend integrado</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {visibleLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition ${
                    isActive ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="text-right">
            <p className="text-sm font-bold text-white">{user?.name}</p>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
          <Badge variant={user?.role === 'admin' ? 'admin' : 'user'}>{user?.role}</Badge>
          <Button variant="ghost" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="rounded-xl p-2 text-slate-200 transition hover:bg-white/10 lg:hidden"
          aria-label="Abrir menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 px-4 pb-4 lg:hidden">
          <nav className="flex flex-col gap-2 py-4">
            {visibleLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition ${
                      isActive ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </NavLink>
              );
            })}
          </nav>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-bold text-white">{user?.name}</p>
            <p className="text-xs text-slate-400">{user?.email}</p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <Badge variant={user?.role === 'admin' ? 'admin' : 'user'}>{user?.role}</Badge>
              <Button variant="ghost" onClick={handleLogout}>Sair</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
