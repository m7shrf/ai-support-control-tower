import { CheckCircle2, Info, Layers, ShieldCheck, X } from 'lucide-react'
import { ROADMAP_PHASES } from '../data/dashboardData'
import { DataBadge } from './Badges'

export function RoadmapTab() {
  return (
    <div className="space-y-6">
      <div className="card-surface-navy rounded-xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#00F5D4]" />
              <h2 className="text-base font-semibold text-white">
                30 / 60 / 90-Day AI Business Analyst Execution Plan
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-300">
              How I would turn this prototype into a production analytics &amp; automation system using SQL, Power BI, n8n, Jira, and Notion.
            </p>
          </div>
          <span className="rounded-full border border-[#00F5D4]/30 bg-[#00F5D4]/10 px-3 py-1 text-[11px] font-medium text-[#00F5D4]">
            Presenter Summary
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {ROADMAP_PHASES.map((phase) => (
            <div
              key={phase.phase}
              className="rounded-xl border border-white/10 bg-[#14161D]/90 p-5"
            >
              <span
                className="font-mono text-xs font-bold uppercase tracking-wider"
                style={{ color: phase.accent }}
              >
                {phase.phase}
              </span>
              <h3 className="mt-1 text-base font-bold text-white">{phase.title}</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-300 leading-relaxed">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: phase.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Methodology & Honesty Strip */}
      <div className="card-surface rounded-xl p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <ShieldCheck className="h-4 w-4 text-[#00F5D4]" />
          Built by Mohammed Ashraf (m7shrf) — Analytics Stack &amp; Data Integrity
        </div>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3 text-xs text-slate-300 leading-relaxed">
          <div className="rounded-lg border border-white/8 bg-black/20 p-3.5">
            <DataBadge type="public" />
            <p className="mt-2">
              Public rating benchmarks reflect approximate publicly visible scores (Google profile, AT App, Trustpilot, Employer Play Store app) reviewed Dec 2026 to ground the business problem.
            </p>
          </div>
          <div className="rounded-lg border border-white/8 bg-black/20 p-3.5">
            <DataBadge type="modeled" />
            <p className="mt-2">
              Voice-of-Customer aspect breakdowns mirror recurring public review themes using modeled proportions and paraphrased examples — never claiming scraped counts as official internal metrics.
            </p>
          </div>
          <div className="rounded-lg border border-white/8 bg-black/20 p-3.5">
            <DataBadge type="simulated" />
            <p className="mt-2">
              All weekly conversation volumes, deflection percentages, SLA durations, and n8n telemetry are simulated demo metrics showcasing dashboard architecture and decision-modeling skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AboutDataModal({ open, onClose }) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-data-title"
    >
      <div className="card-surface-navy relative w-full max-w-xl rounded-2xl p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-[#00F5D4]">
          <Info className="h-5 w-5" />
          <h3 id="about-data-title" className="text-lg font-bold text-white">About Data Transparency</h3>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-300">
          This control tower was designed as a <strong className="text-white">live prototype</strong> for AI Business &amp; Data Analyst workflows in high-volume domestic-staffing and visa-automation platforms. Every chart clearly labels its data source so zero simulated numbers are ever misrepresented as internal company data.
        </p>

        <div className="mt-4 space-y-3 text-xs text-slate-300">
          <div className="rounded-lg border border-white/10 bg-black/30 p-3">
            <DataBadge type="public" />
            <p className="mt-1.5">
              Approximate public ratings (~4.7★ Google profile, ~4.1★ worker app, ~3.6★ Trustpilot, ~1.9★ employer Play Store app) summarized from public pages as of Dec 2026.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/30 p-3">
            <DataBadge type="modeled" />
            <p className="mt-1.5">
              Aspect sentiment bars and paraphrased snippets synthesize common public customer themes — applying the same aspect-based NLP approach used in the TourSights Power BI capstone.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/30 p-3">
            <DataBadge type="simulated" />
            <p className="mt-1.5">
              All operational KPIs, 12-week series, Loop-Guard projections, Visa SLA durations, and n8n workflow health stats are simulated demo metrics built for interactive exploration.
            </p>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-[#00F5D4] px-4 py-2 text-xs font-bold text-[#0F1117] hover:bg-[#00e0c2]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
