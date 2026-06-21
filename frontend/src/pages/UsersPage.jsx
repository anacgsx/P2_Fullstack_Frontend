import { Plus, RefreshCcw, Pencil, Trash2, Search, UserCog } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Card from '../components/Card';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import Input from '../components/Input';
import Loading from '../components/Loading';
import Select from '../components/Select';
import { useToast } from '../context/ToastContext';
import api from '../services/api';
import { extractApiError, formatDate } from '../utils/formatters';

const emptyForm = {
  name: '',
  email: '',
  password: '',
  role: 'user'
};

export default function UsersPage() {
  const { notify } = useToast();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [removeTarget, setRemoveTarget] = useState(null);

  const filteredUsers = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return users;
    return users.filter((user) =>
      [user.name, user.email, user.role].some((field) => String(field || '').toLowerCase().includes(term))
    );
  }, [users, query]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (error) {
      notify(extractApiError(error), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const clearForm = () => {
    setForm(emptyForm);
    setEditing(null);
  };

  const handleEdit = (user) => {
    setEditing(user);
    setForm({ name: user.name, email: user.email, password: '', role: user.role });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        const payload = {
          name: form.name,
          email: form.email,
          role: form.role
        };
        if (form.password) payload.password = form.password;
        await api.put(`/users/${editing.id}`, payload);
        notify('Usuário atualizado com sucesso.', 'success');
      } else {
        const registerResponse = await api.post('/auth/register', {
          name: form.name,
          email: form.email,
          password: form.password
        });
        const createdUser = registerResponse.data.user;
        if (form.role !== createdUser.role) {
          await api.put(`/users/${createdUser.id}`, { role: form.role });
        }
        notify('Usuário cadastrado com sucesso.', 'success');
      }
      clearForm();
      await loadUsers();
    } catch (error) {
      notify(extractApiError(error), 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    if (!removeTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/users/${removeTarget.id}`);
      notify('Usuário removido com sucesso.', 'success');
      setRemoveTarget(null);
      await loadUsers();
    } catch (error) {
      notify(extractApiError(error), 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Badge variant="admin">Área admin</Badge>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">Usuários</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Gerencie usuários salvos no PostgreSQL. Esta tela exige token JWT e perfil administrador.
          </p>
        </div>
        <Button variant="secondary" onClick={loadUsers} disabled={loading}>
          <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Atualizar lista
        </Button>
      </div>

      <Card>
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-black text-white">{editing ? 'Editar usuário' : 'Cadastrar usuário'}</h2>
            <p className="mt-1 text-sm text-slate-400">
              O cadastro usa a rota pública de registro e, se necessário, atualiza o perfil via rota administrativa.
            </p>
          </div>
          {editing && <Button variant="ghost" onClick={clearForm}>Cancelar edição</Button>}
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <Input label="Nome" name="name" value={form.name} onChange={handleChange} placeholder="Ana Carolina" minLength={3} required />
          <Input label="E-mail" name="email" type="email" value={form.email} onChange={handleChange} placeholder="ana@email.com" required />
          <Input
            label={editing ? 'Nova senha (opcional)' : 'Senha'}
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Mínimo 8 caracteres"
            minLength={form.password ? 8 : undefined}
            required={!editing}
          />
          <Select label="Perfil" name="role" value={form.role} onChange={handleChange}>
            <option value="user">user</option>
            <option value="admin">admin</option>
          </Select>
          <div className="flex items-end">
            <Button type="submit" className="w-full" disabled={saving}>
              <Plus className="h-4 w-4" />
              {saving ? 'Salvando...' : editing ? 'Salvar' : 'Cadastrar'}
            </Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-black text-white">Usuários cadastrados</h2>
            <p className="mt-1 text-sm text-slate-400">Total: {users.length} usuário(s)</p>
          </div>
          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar usuário..."
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
            />
          </div>
        </div>

        {loading ? <Loading /> : filteredUsers.length === 0 ? (
          <EmptyState title="Nenhum usuário encontrado" description="Cadastre usuários ou ajuste a busca." />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                <thead className="bg-white/5 text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-black">ID</th>
                    <th className="px-4 py-3 font-black">Nome</th>
                    <th className="px-4 py-3 font-black">E-mail</th>
                    <th className="px-4 py-3 font-black">Perfil</th>
                    <th className="px-4 py-3 font-black">Criado em</th>
                    <th className="px-4 py-3 text-right font-black">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="bg-slate-950/20 transition hover:bg-white/[0.04]">
                      <td className="whitespace-nowrap px-4 py-4 text-slate-400">#{user.id}</td>
                      <td className="whitespace-nowrap px-4 py-4 font-bold text-white">
                        <span className="inline-flex items-center gap-2"><UserCog className="h-4 w-4 text-cyan-300" />{user.name}</span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-slate-300">{user.email}</td>
                      <td className="whitespace-nowrap px-4 py-4"><Badge variant={user.role === 'admin' ? 'admin' : 'user'}>{user.role}</Badge></td>
                      <td className="whitespace-nowrap px-4 py-4 text-slate-400">{formatDate(user.created_at)}</td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <div className="flex justify-end gap-2">
                          <Button variant="secondary" className="px-3" onClick={() => handleEdit(user)}><Pencil className="h-4 w-4" /></Button>
                          <Button variant="danger" className="px-3" onClick={() => setRemoveTarget(user)}><Trash2 className="h-4 w-4" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Card>

      <ConfirmModal
        open={Boolean(removeTarget)}
        title="Remover usuário"
        description="Esta ação removerá o usuário do banco PostgreSQL. Confira antes de confirmar."
        confirmLabel="Remover"
        loading={deleting}
        onCancel={() => setRemoveTarget(null)}
        onConfirm={handleRemove}
      />
    </div>
  );
}
