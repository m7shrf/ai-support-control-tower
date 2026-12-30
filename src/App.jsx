import { useMemo, useState } from 'react'
import {
  Activity,
  Bot,
  Filter,
  Info,
  Layers,
  LayoutDashboard,
  MessageSquareQuote,
  Workflow,
} from 'lucide-react'
import {
  CHANNEL_OPTIONS,
  CHANNEL_PROFILE,
  INTENT_OPTIONS,
  INTENT_PROFILE,
  WEEKLY_SERIES_BASE,
  WINDOW_OPTIONS,
} from './data/dashboardData'
import { OverviewTab } from './components/OverviewTab'
import { ChatbotLabTab } from './components/ChatbotLabTab'
import { VocTab } from './components/VocTab'
import { PipelineTab } from './components/PipelineTab'
import { AboutDataModal, RoadmapTab } from './components/RoadmapModal'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'chatbot', label: 'AI Chatbot Lab', icon: Bot },
  { id: 'voc', label: 'Voice of Customer', icon: MessageSquareQuote },
  { id: 'pipeline', label: 'Visa SLA & n8n', icon: Workflow },
  { id: 'roadmap', label: '90-Day Plan', icon: Layers },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [intentFilter, setIntentFilter] = useState('All Intents')
  const [channelFilter, setChannelFilter] = useState('All Channels')
  const [windowId, setWindowId] = useState('12w')
  const [aboutOpen, setAboutOpen] = useState(false)

  const { filteredSeries, summary } = useMemo(() => {
    const win = WINDOW_OPTIONS.find((w) => w.id === windowId) || WINDOW_OPTIONS[0]
    const iProf = INTENT_PROFILE[intentFilter]
    const cProf = CHANNEL_PROFILE[channelFilter]
    const slice = WEEKLY_SERIES_BASE.slice(-win.weeks)

    const computed = slice.map((pt) => {
      const total = Math.round(pt.total * iProf.share * cProf.share)
      const baseDeflRatio = pt.botResolved / pt.total
      const adjDeflRatio = Math.min(0.88, Math.max(0.32, baseDeflRatio * iProf.deflectionBias * cProf.deflectionBias))
      const botResolved = Math.round(total * adjDeflRatio)
      const humanEscalated = Math.max(0, total - botResolved)
      const baseLoopRatio = pt.loopFlagged / pt.total
      const adjLoopRatio = Math.min(0.28, Math.max(0.015, baseLoopRatio * iProf.loopBias * cProf.loopBias))
      const loopFlagged = Math.round(total * adjLoopRatio)
      const avgResHrs = Number((pt.avgResHrs * iProf.resBias * cProf.resBias).toFixed(1))
      const csat = Math.min(4.8, Math.max(2.2, pt.csat + iProf.csatOffset))
      const slaMet = Math.min(97, Math.max(54, pt.slaMet + iProf.slaOffset))

      return { ...pt, total, botResolved, humanEscalated, loopFlagged, avgResHrs, csat, slaMet }
    })

    const totalVolume = computed.reduce((s, r) => s + r.total, 0)
    const totalBot = computed.reduce((s, r) => s + r.botResolved, 0)
    const totalLoop = computed.reduce((s, r) => s + r.loopFlagged, 0)
    const avgResHrs = computed.reduce((s, r) => s + r.avgResHrs, 0) / computed.length
    const csat = computed.reduce((s, r) => s + r.csat, 0) / computed.length
    const slaMet = computed.reduce((s, r) => s + r.slaMet, 0) / computed.length

    return {
      filteredSeries: computed,
      summary: {
        totalVolume,
        deflectionRate: totalVolume ? (totalBot / totalVolume) * 100 : 0,
        loopRate: totalVolume ? (totalLoop / totalVolume) * 100 : 0,
        avgResHrs,
        csat,
        slaMet,
        urgentShare: iProf.urgentPct,
      },
    }
  }, [intentFilter, channelFilter, windowId])

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#0F1117] text-slate-100">
      {/* Subtle Top Navy Glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-64 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% -15%, rgba(0,0,128,0.85), rgba(0,245,212,0.08) 55%, transparent 100%)',
        }}
      />

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0F1117]/90 backdrop-blur-md">
        <div className="mx-auto max-w-[1380px] px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00F5D4]/30 bg-gradient-to-br from-[#000080] to-[#1E1E24] shadow-lg">
                <Activity className="h-5 w-5 text-[#00F5D4]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
                    AI Support Control Tower
                  </h1>
                  <span className="hidden rounded-full border border-[#F2A900]/35 bg-[#F2A900]/12 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#F2A900] sm:inline-flex">
                    Demo Prototype
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Public UX Benchmark + Simulated Chatbot, Visa SLA &amp; n8n Telemetry · by <span className="text-slate-200 font-medium">m7shrf</span>
                </p>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#1E1E24] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#00F5D4]/40 hover:text-[#00F5D4]"
              >
                <Info className="h-3.5 w-3.5" />
                About Data
              </button>
            </div>
          </div>

          {/* Nav + Filters Bar */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
            <nav className="flex flex-wrap items-center gap-1.5" aria-label="Dashboard sections">
              {TABS.map((tab) => {
                const Icon = tab.icon
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#00F5D4] text-[#0F1117] shadow-sm'
                        : 'bg-[#1E1E24] text-slate-300 border border-white/8 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>

            {(activeTab === 'overview' || activeTab === 'chatbot') && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="hidden items-center gap-1 text-[11px] text-slate-400 md:inline-flex">
                  <Filter className="h-3 w-3" />
                  Slice:
                </span>
                <select
                  value={intentFilter}
                  onChange={(e) => setIntentFilter(e.target.value)}
                  className="rounded-lg border border-white/12 bg-[#1E1E24] px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-[#00F5D4]"
                >
                  {INTENT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <select
                  value={channelFilter}
                  onChange={(e) => setChannelFilter(e.target.value)}
                  className="rounded-lg border border-white/12 bg-[#1E1E24] px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-[#00F5D4]"
                >
                  {CHANNEL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <select
                  value={windowId}
                  onChange={(e) => setWindowId(e.target.value)}
                  className="rounded-lg border border-white/12 bg-[#1E1E24] px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-[#00F5D4]"
                >
                  {WINDOW_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[1380px] px-4 py-6 sm:px-6">
        {activeTab === 'overview' && (
          <OverviewTab
            series={filteredSeries}
            summary={summary}
            intentFilter={intentFilter}
            channelFilter={channelFilter}
            onJumpTab={handleTabChange}
          />
        )}
        {activeTab === 'chatbot' && <ChatbotLabTab summary={summary} />}
        {activeTab === 'voc' && <VocTab />}
        {activeTab === 'pipeline' && <PipelineTab />}
        {activeTab === 'roadmap' && <RoadmapTab />}
      </main>

      <footer className="relative z-10 mt-8 border-t border-white/8 bg-[#0B0D12]/80">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-[11px] text-slate-400 sm:px-6">
          <span>
            AI Support Control Tower · Concept &amp; Analytics by <strong className="text-slate-200">Mohammed Ashraf (m7shrf)</strong>
          </span>
          <span>
            Public benchmarks are approximate references (Dec 2026); operational metrics are simulated for demonstration.
          </span>
        </div>
      </footer>

      <AboutDataModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  )
}
