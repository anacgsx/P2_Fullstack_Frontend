import { Plus, RefreshCcw, Pencil, Trash2, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Card from '../components/Card';
import Checkbox from '../components/Checkbox';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import Input from '../components/Input';
import Loading from '../components/Loading';
import { useToast } from '../context/ToastContext';
import { crudService } from '../services/crudService';
import { extractApiError, formatCurrency, formatDate } from '../utils/formatters';

const resourceConfigs = {
  cars: {
    title: 'Carros',
    subtitle: 'Gerencie os carros cadastrados no MongoDB.',
    endpoint: '/cars',
    idField: '_id',
    searchFields: ['modelo', 'marca', 'cor'],
    fields: [
      { name: 'modelo', label: 'Modelo', type: 'text', required: true, placeholder: 'Civic' },
      { name: 'marca', label: 'Marca', type: 'text', required: true, placeholder: 'Honda' },
      { name: 'ano', label: 'Ano', type: 'number', required: true, placeholder: '2024' },
      { name: 'cor', label: 'Cor', type: 'text', required: true, placeholder: 'Preto' },
      { name: 'preco', label: 'Preço', type: 'number', required: true, placeholder: '120000' }
    ],
    columns: [
      { key: 'modelo', label: 'Modelo' },
      { key: 'marca', label: 'Marca' },
      { key: 'ano', label: 'Ano' },
      { key: 'cor', label: 'Cor' },
      { key: 'preco', label: 'Preço', format: formatCurrency }
    ],
    empty: { modelo: '', marca: '', ano: '', cor: '', preco: '' }
  },
  motorcycles: {
    title: 'Motos',
    subtitle: 'Gerencie motos com rotas protegidas por JWT.',
    endpoint: '/motorcycles',
    idField: '_id',
    searchFields: ['modelo', 'marca'],
    fields: [
      { name: 'modelo', label: 'Modelo', type: 'text', required: true, placeholder: 'CB 500F' },
      { name: 'marca', label: 'Marca', type: 'text', required: true, placeholder: 'Honda' },
      { name: 'cilindradas', label: 'Cilindradas', type: 'number', required: true, placeholder: '500' },
      { name: 'ano', label: 'Ano', type: 'number', required: true, placeholder: '2024' },
      { name: 'preco', label: 'Preço', type: 'number', required: true, placeholder: '42000' }
    ],
    columns: [
      { key: 'modelo', label: 'Modelo' },
      { key: 'marca', label: 'Marca' },
      { key: 'cilindradas', label: 'Cilindradas' },
      { key: 'ano', label: 'Ano' },
      { key: 'preco', label: 'Preço', format: formatCurrency }
    ],
    empty: { modelo: '', marca: '', cilindradas: '', ano: '', preco: '' }
  },
  'clothing-brands': {
    title: 'Marcas de roupa',
    subtitle: 'Controle as marcas de roupa cadastradas na API.',
    endpoint: '/clothing-brands',
    idField: '_id',
    searchFields: ['nome', 'segmento', 'paisOrigem'],
    fields: [
      { name: 'nome', label: 'Nome', type: 'text', required: true, placeholder: 'Glow Wear' },
      { name: 'segmento', label: 'Segmento', type: 'text', required: true, placeholder: 'Streetwear' },
      { name: 'paisOrigem', label: 'País de origem', type: 'text', required: true, placeholder: 'Brasil' },
      { name: 'anoFundacao', label: 'Ano de fundação', type: 'number', required: true, placeholder: '2020' },
      { name: 'ativa', label: 'Marca ativa', type: 'checkbox' }
    ],
    columns: [
      { key: 'nome', label: 'Nome' },
      { key: 'segmento', label: 'Segmento' },
      { key: 'paisOrigem', label: 'País' },
      { key: 'anoFundacao', label: 'Fundação' },
      { key: 'ativa', label: 'Status', format: (value) => (value ? 'Ativa' : 'Inativa') }
    ],
    empty: { nome: '', segmento: '', paisOrigem: '', anoFundacao: '', ativa: true }
  }
};

function normalizePayload(config, form) {
  return config.fields.reduce((payload, field) => {
    const value = form[field.name];
    if (field.type === 'number') payload[field.name] = Number(value);
    else if (field.type === 'checkbox') payload[field.name] = Boolean(value);
    else payload[field.name] = value;
    return payload;
  }, {});
}

export default function ResourcePage({ resource }) {
  const config = resourceConfigs[resource];
  const service = useMemo(() => crudService(config.endpoint), [config.endpoint]);
  const { notify } = useToast();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(config.empty);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [removeTarget, setRemoveTarget] = useState(null);
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) =>
      config.searchFields.some((field) => String(item[field] || '').toLowerCase().includes(term))
    );
  }, [items, query, config.searchFields]);

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await service.list();
      setItems(data);
    } catch (error) {
      notify(extractApiError(error), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setForm(config.empty);
    setEditing(null);
    setQuery('');
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resource]);

  const handleChange = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleEdit = (item) => {
    const nextForm = config.fields.reduce((acc, field) => {
      acc[field.name] = item[field.name] ?? config.empty[field.name];
      return acc;
    }, {});
    setForm(nextForm);
    setEditing(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearForm = () => {
    setForm(config.empty);
    setEditing(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = normalizePayload(config, form);
      if (editing) {
        await service.update(editing[config.idField], payload);
        notify(`${config.title}: item atualizado com sucesso.`, 'success');
      } else {
        await service.create(payload);
        notify(`${config.title}: item cadastrado com sucesso.`, 'success');
      }
      clearForm();
      await loadItems();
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
      await service.remove(removeTarget[config.idField]);
      notify(`${config.title}: item removido com sucesso.`, 'success');
      setRemoveTarget(null);
      await loadItems();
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
          <Badge variant="neutral">CRUD protegido</Badge>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">{config.title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">{config.subtitle}</p>
        </div>
        <Button variant="secondary" onClick={loadItems} disabled={loading}>
          <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Atualizar lista
        </Button>
      </div>

      <Card>
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-black text-white">{editing ? 'Editar item' : 'Cadastrar novo item'}</h2>
            <p className="mt-1 text-sm text-slate-400">Campos validados pela API antes de salvar.</p>
          </div>
          {editing && <Button variant="ghost" onClick={clearForm}>Cancelar edição</Button>}
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {config.fields.map((field) => (
            field.type === 'checkbox' ? (
              <div key={field.name} className="flex items-end">
                <Checkbox label={field.label} checked={Boolean(form[field.name])} onChange={(value) => handleChange(field.name, value)} />
              </div>
            ) : (
              <Input
                key={field.name}
                label={field.label}
                type={field.type}
                value={form[field.name]}
                onChange={(event) => handleChange(field.name, event.target.value)}
                placeholder={field.placeholder}
                required={field.required}
                min={field.type === 'number' ? 0 : undefined}
              />
            )
          ))}
          <div className="flex items-end">
            <Button type="submit" className="w-full" disabled={saving}>
              <Plus className="h-4 w-4" />
              {saving ? 'Salvando...' : editing ? 'Salvar alterações' : 'Cadastrar'}
            </Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-black text-white">Itens cadastrados</h2>
            <p className="mt-1 text-sm text-slate-400">Total: {items.length} registro(s)</p>
          </div>
          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar..."
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
            />
          </div>
        </div>

        {loading ? <Loading /> : filteredItems.length === 0 ? (
          <EmptyState description="Nenhum registro encontrado para este recurso." />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                <thead className="bg-white/5 text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    {config.columns.map((column) => <th key={column.key} className="px-4 py-3 font-black">{column.label}</th>)}
                    <th className="px-4 py-3 font-black">Criado em</th>
                    <th className="px-4 py-3 text-right font-black">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredItems.map((item) => (
                    <tr key={item[config.idField]} className="bg-slate-950/20 transition hover:bg-white/[0.04]">
                      {config.columns.map((column) => (
                        <td key={column.key} className="whitespace-nowrap px-4 py-4 text-slate-200">
                          {column.format ? column.format(item[column.key]) : item[column.key]}
                        </td>
                      ))}
                      <td className="whitespace-nowrap px-4 py-4 text-slate-400">{formatDate(item.createdAt)}</td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <div className="flex justify-end gap-2">
                          <Button variant="secondary" className="px-3" onClick={() => handleEdit(item)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="danger" className="px-3" onClick={() => setRemoveTarget(item)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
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
        title="Remover item"
        description="Esta ação enviará uma requisição DELETE para a API. O registro será removido do banco NoSQL."
        confirmLabel="Remover"
        loading={deleting}
        onCancel={() => setRemoveTarget(null)}
        onConfirm={handleRemove}
      />
    </div>
  );
}
