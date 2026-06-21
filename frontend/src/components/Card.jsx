export default function Card({ children, className = '' }) {
  return (
    <div className={`rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-soft backdrop-blur ${className}`}>
      {children}
    </div>
  );
}
