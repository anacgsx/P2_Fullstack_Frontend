export default function Loading({ text = 'Carregando...' }) {
  return (
    <div className="flex min-h-[220px] items-center justify-center text-slate-300">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-cyan-300 border-t-transparent" />
        <span className="text-sm font-semibold">{text}</span>
      </div>
    </div>
  );
}
