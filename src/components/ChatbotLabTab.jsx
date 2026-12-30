import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Bot, ShieldCheck, Sliders, Zap } from 'lucide-react'
import { DataBadge, SeverityBadge } from './Badges'
import { INTENT_BREAKDOWN, LIVE_ESCALATION_QUEUE } from '../data/dashboardData'

export function ChatbotLabTab({ summary }) {
  const [loopGuardEnabled, setLoopGuardEnabled] = useState(true)
  const [maxTurns, setMaxTurns] = useState(2)
  const [keywordBoost, setKeywordBoost] = useState(true)
  const [riskFilter, setRiskFilter] = useState('All')

  // Interactive model estimating the operational trade-off of smart escalation rules
  const projection = useMemo(() => {
    const baseLoop = summary.loopRate
    const baseDefl = summary.deflectionRate
    const baseCsat = summary.csat
    const baseSla = summary.slaMet

    if (!loopGuardEnabled) {
      return {
        loopRate: Math.min(24, baseLoop * 1.48),
        deflectionRate: Math.min(76, baseDefl + 8.4),
        csat: Math.max(2.1, baseCsat - 0.55),
        slaMet: Math.max(55, baseSla - 11),
        humanLoadDelta: -18,
        recoveredClients: 0,
      }
    }

    const turnFactor = (4 - maxTurns) * 0.16 // tighter threshold = fewer loops, slightly lower deflection
    const kwFactor = keywordBoost ? 0.22 : 0
    const reduction = Math.min(0.72, turnFactor + kwFactor)

    const newLoop = Math.max(1.8, baseLoop * (1 - reduction))
    const deflCost = (turnFactor * 9.5) + (keywordBoost ? 2.8 : 0)
    const newDefl = Math.max(42, baseDefl - deflCost)
    const newCsat = Math.min(4.7, baseCsat + (baseLoop - newLoop) * 0.11)
    const newSla = Math.min(96, baseSla + (baseLoop - newLoop) * 1.35)
    const humanLoadDelta = Math.round(deflCost * 1.9)
    const recoveredClients = Math.round(((baseLoop - newLoop) / 100) * summary.totalVolume * 0.35)

    return {
      loopRate: newLoop,
      deflectionRate: newDefl,
      csat: newCsat,
      slaMet: newSla,
      humanLoadDelta,
      recoveredClients,
    }
  }, [loopGuardEnabled, maxTurns, keywordBoost, summary])

  const filteredQueue = LIVE_ESCALATION_QUEUE.filter(
    (row) => riskFilter === 'All' || row.risk === riskFilter
  )

  return (
    <div className="space-y-6">
      {/* Interactive Loop-Guard Simulator */}
      <div className="card-surface-navy rounded-xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-[#00F5D4]" />
              <h2 className="text-base font-semibold text-white">
                Interactive Loop-Guard Escalation Simulator
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-300">
              Model the trade-off between aggressive bot deflection and human escalation rules in n8n.
            </p>
          </div>
          <DataBadge type="simulated" label="Interactive Demo Model" />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-4 rounded-xl border border-white/10 bg-black/25 p-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Enable Smart Loop-Guard</p>
                <p className="text-[11px] text-slate-400">
                  Route frustrated chats directly to human advisors
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLoopGuardEnabled((v) => !v)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  loopGuardEnabled ? 'bg-[#00F5D4]' : 'bg-slate-600'
                }`}
                aria-label="Toggle Loop-Guard"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-[#0F1117] transition-transform ${
                    loopGuardEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className={!loopGuardEnabled ? 'opacity-45 pointer-events-none' : ''}>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-200">
                  Max Repeated Bot Turns Before Escalation
                </span>
                <span className="font-mono font-bold text-[#F2A900] tabular-nums">
                  {maxTurns} {maxTurns === 1 ? 'turn' : 'turns'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={maxTurns}
                onChange={(e) => setMaxTurns(Number(e.target.value))}
                className="mt-2 w-full accent-[#F2A900] cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                <span>1 (CX First)</span>
                <span>2 (Balanced)</span>
                <span>3</span>
                <span>4 (Cost First)</span>
              </div>
            </div>

            <label
              className={`flex cursor-pointer items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 ${
                !loopGuardEnabled ? 'opacity-45 pointer-events-none' : ''
              }`}
            >
              <div>
                <p className="text-xs font-medium text-slate-200">
                  Urgency Keyword Bypass
                </p>
                <p className="text-[10px] text-slate-400">
                  Auto-route &quot;visa expiring&quot;, &quot;passport&quot;, &quot;fine&quot;, &quot;refund&quot;
                </p>
              </div>
              <input
                type="checkbox"
                checked={keywordBoost}
                onChange={(e) => setKeywordBoost(e.target.checked)}
                className="h-4 w-4 accent-[#00F5D4]"
              />
            </label>
          </div>

          {/* Projected Outcomes */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#14161D]/90 p-4">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Projected Loop Rate
              </p>
              <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#F2A900]">
                {projection.loopRate.toFixed(1)}%
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Baseline: {summary.loopRate.toFixed(1)}%
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#14161D]/90 p-4">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Projected CSAT
              </p>
              <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#00F5D4]">
                {projection.csat.toFixed(2)}★
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Baseline: {summary.csat.toFixed(2)}★
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#14161D]/90 p-4">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Effective Deflection
              </p>
              <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-white">
                {projection.deflectionRate.toFixed(1)}%
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Advisor load {projection.humanLoadDelta >= 0 ? `+${projection.humanLoadDelta}%` : `${projection.humanLoadDelta}%`}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#14161D]/90 p-4">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                SLA Compliance
              </p>
              <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#00F5D4]">
                {projection.slaMet.toFixed(0)}%
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Est. {projection.recoveredClients.toLocaleString()} rescued chats
              </p>
            </div>

            <div className="col-span-2 flex items-center gap-2.5 rounded-lg border border-[#00F5D4]/20 bg-[#00F5D4]/8 px-3.5 py-2.5 text-xs text-slate-200">
              {loopGuardEnabled ? (
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#00F5D4]" />
              ) : (
                <Bot className="h-4 w-4 shrink-0 text-[#FF5C77]" />
              )}
              <span>
                {loopGuardEnabled
                  ? `Recommended sweet spot: 2 turns + keyword bypass keeps deflection strong while cutting frustrating loops by protecting urgent visa/contract clients.`
                  : `Deflection rises on paper, but clients hit dead-ends and CSAT plunges — reproducing the exact pattern seen in negative Play Store reviews.`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Intent Performance Breakdown */}
      <div className="card-surface rounded-xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-white">
              Deflection Rate vs. Loop Risk by Customer Intent
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
              Not all intents should be deflected equally — automate FAQs, fast-track urgent legal/visa cases
            </p>
          </div>
          <DataBadge type="simulated" />
        </div>

        <div className="mt-4 h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={INTENT_BREAKDOWN} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="intent" stroke="#cbd5e1" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#14161D',
                  border: '1px solid rgba(148,163,184,0.25)',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="deflectionPct" name="AI Deflection %" fill="#00F5D4" radius={[6, 6, 0, 0]} />
              <Bar dataKey="loopRiskPct" name="Bot-Loop Risk %" fill="#F2A900" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Live Escalation Queue */}
      <div className="card-surface rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-[#F2A900]" />
              <h3 className="text-base font-semibold text-white">
                Sample Auto-Escalation Queue (Jira / Advisor Routing)
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              How n8n hands off context so the human advisor never asks the client to repeat themselves
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {['All', 'Critical', 'High', 'Medium', 'Low'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setRiskFilter(lvl)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  riskFilter === lvl
                    ? 'bg-[#00F5D4]/20 text-[#00F5D4] border border-[#00F5D4]/40'
                    : 'bg-white/[0.04] text-slate-300 border border-transparent hover:bg-white/[0.08]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-2.5 pr-3 font-medium">ID</th>
                <th className="py-2.5 pr-3 font-medium">Intent · Channel</th>
                <th className="py-2.5 pr-3 font-medium">Trigger Rule</th>
                <th className="py-2.5 pr-3 font-medium">Wait / SLA</th>
                <th className="py-2.5 pr-3 font-medium">Risk</th>
                <th className="py-2.5 font-medium">AI Handoff Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredQueue.map((row) => (
                <tr key={row.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-3 font-mono font-semibold text-white">{row.id}</td>
                  <td className="py-3 pr-3">
                    <p className="font-medium text-slate-100">{row.intent}</p>
                    <p className="text-[11px] text-slate-400">{row.channel}</p>
                  </td>
                  <td className="py-3 pr-3 font-mono text-[11px] text-[#F2A900]">{row.trigger}</td>
                  <td className="py-3 pr-3 font-mono tabular-nums text-slate-200">
                    {row.waitMins}m / <span className="text-slate-400">{row.slaMins}m</span>
                  </td>
                  <td className="py-3 pr-3">
                    <SeverityBadge level={row.risk} />
                  </td>
                  <td className="py-3 text-slate-300 leading-relaxed max-w-[290px]">
                    {row.summary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
