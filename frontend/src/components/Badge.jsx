const variants = {
  admin: 'bg-cyan-400/15 text-cyan-200 ring-cyan-300/30',
  user: 'bg-violet-400/15 text-violet-200 ring-violet-300/30',
  success: 'bg-emerald-400/15 text-emerald-200 ring-emerald-300/30',
  neutral: 'bg-slate-400/15 text-slate-200 ring-slate-300/20'
};

export default function Badge({ children, variant = 'neutral' }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ${variants[variant] || variants.neutral}`}>
      {children}
    </span>
  );
}
