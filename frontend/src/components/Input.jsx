export default function Input({ label, error, className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-sm font-semibold text-slate-200">{label}</span>}
      <input
        className={`w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 ${className}`}
        {...props}
      />
      {error && <span className="mt-1 block text-xs font-medium text-rose-300">{error}</span>}
    </label>
  );
}
