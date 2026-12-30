export function DataBadge({ type = 'simulated', label }) {
  const styles = {
    public: 'bg-[#00F5D4]/12 text-[#00F5D4] border-[#00F5D4]/30',
    simulated: 'bg-[#F2A900]/12 text-[#F2A900] border-[#F2A900]/30',
    modeled: 'bg-sky-400/12 text-sky-300 border-sky-400/30',
  }
  const defaults = {
    public: 'Public Reference',
    simulated: 'Simulated Demo Metrics',
    modeled: 'Public Themes · Modeled',
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap ${styles[type] || styles.simulated}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          type === 'public' ? 'bg-[#00F5D4]' : type === 'modeled' ? 'bg-sky-400' : 'bg-[#F2A900]'
        }`}
      />
      {label || defaults[type]}
    </span>
  )
}

export function SeverityBadge({ level }) {
  const map = {
    Critical: 'bg-[#FF5C77]/15 text-[#FF8599] border-[#FF5C77]/35',
    High: 'bg-[#F2A900]/15 text-[#F7C244] border-[#F2A900]/35',
    Medium: 'bg-sky-400/15 text-sky-300 border-sky-400/30',
    Low: 'bg-slate-400/15 text-slate-300 border-slate-400/30',
    Strength: 'bg-[#00F5D4]/15 text-[#00F5D4] border-[#00F5D4]/35',
    Healthy: 'bg-[#00F5D4]/15 text-[#00F5D4] border-[#00F5D4]/35',
    Warning: 'bg-[#F2A900]/15 text-[#F7C244] border-[#F2A900]/35',
    Degraded: 'bg-[#FF5C77]/15 text-[#FF8599] border-[#FF5C77]/35',
  }
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
        map[level] || map.Low
      }`}
    >
      {level}
    </span>
  )
}
