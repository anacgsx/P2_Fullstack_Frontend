const variants = {
  primary: 'bg-cyan-400 text-slate-950 hover:bg-cyan-300 focus:ring-cyan-300',
  secondary: 'bg-white/10 text-white hover:bg-white/15 focus:ring-white/30',
  danger: 'bg-rose-500 text-white hover:bg-rose-400 focus:ring-rose-300',
  ghost: 'bg-transparent text-slate-300 hover:bg-white/10 focus:ring-white/20'
};

export default function Button({ type = 'button', variant = 'primary', className = '', disabled = false, children, ...props }) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
