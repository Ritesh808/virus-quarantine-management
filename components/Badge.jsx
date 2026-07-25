const TONES = {
  moss: "bg-moss/10 text-moss border-moss/30",
  rose: "bg-rose/10 text-rose border-rose/30",
  amber: "bg-amber/10 text-amber border-amber/30",
  teal: "bg-teal/10 text-teal border-teal/30",
  ink: "bg-ink/5 text-ink/70 border-ink/10",
};

export default function Badge({ tone = "ink", children }) {
  return (
    <span
      className={`readout inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
