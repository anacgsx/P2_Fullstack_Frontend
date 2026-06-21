import { PackageOpen } from 'lucide-react';

export default function EmptyState({ title = 'Nada encontrado', description = 'Cadastre um item para começar.' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-14 text-center">
      <PackageOpen className="mb-4 h-12 w-12 text-slate-500" />
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-400">{description}</p>
    </div>
  );
}
