export default function Select({ label, children, className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-sm font-semibold text-slate-200">{label}</span>}
      <select
        className={`w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 ${className}`}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
