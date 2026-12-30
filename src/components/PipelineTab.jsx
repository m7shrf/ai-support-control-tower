import { useState } from 'react'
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
import { ArrowRight, Clock, Cpu, Workflow } from 'lucide-react'
import { N8N_WORKFLOWS, VISA_PIPELINE } from '../data/dashboardData'
import { DataBadge, SeverityBadge } from './Badges'

export function PipelineTab() {
  const [selectedWf, setSelectedWf] = useState(N8N_WORKFLOWS[0])

  const totalHoursSaved = N8N_WORKFLOWS.reduce((sum, w) => sum + w.hoursSavedPerWeek, 0)
  const totalRuns = N8N_WORKFLOWS.reduce((sum, w) => sum + w.runsPerWeek, 0)
  const avgDaysTotal = VISA_PIPELINE.reduce((sum, s) => sum + s.avgDays, 0)
  const targetDaysTotal = VISA_PIPELINE.reduce((sum, s) => sum + s.targetDays, 0)

  return (
    <div className="space-y-6">
      {/* Visa Processing SLA Bottlenecks */}
      <div className="card-surface rounded-xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#F2A900]" />
              <h2 className="text-base font-semibold text-white">
                Visa &amp; Sponsorship Pipeline — Avg Days vs. Target SLA
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              Total cycle: <span className="font-mono text-[#F2A900] font-semibold">{avgDaysTotal.toFixed(1)}d</span> avg vs{' '}
              <span className="font-mono text-[#00F5D4] font-semibold">{targetDaysTotal.toFixed(1)}d</span> target — Stages 2 &amp; 3 drive most follow-up chats
            </p>
          </div>
          <DataBadge type="simulated" />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="h-[260px] lg:col-span-7">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={VISA_PIPELINE} margin={{ top: 8, right: 16, left: -8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis
                  dataKey="stage"
                  stroke="#cbd5e1"
                  fontSize={10}
                  tickFormatter={(v) => v.split('. ')[1]?.split(' ')[0] || v}
                />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v}d`} />
                <Tooltip
                  formatter={(v) => [`${v} days`, undefined]}
                  contentStyle={{
                    backgroundColor: '#14161D',
                    border: '1px solid rgba(148,163,184,0.25)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="avgDays" name="Actual Avg Days" fill="#F2A900" radius={[6, 6, 0, 0]} />
                <Bar dataKey="targetDays" name="Target SLA Days" fill="#00F5D4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2.5 lg:col-span-5">
            {VISA_PIPELINE.map((stage) => (
              <div
                key={stage.stage}
                className="flex items-center justify-between gap-3 rounded-lg border border-white/8 bg-black/25 px-3.5 py-2.5"
              >
                <div>
                  <p className="text-xs font-semibold text-white">{stage.stage}</p>
                  <p className="text-[11px] text-slate-400">
                    {stage.activeCases} active cases · Owner: {stage.owner}
                  </p>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <p className="text-xs font-bold text-white">
                    {stage.avgDays}d <span className="text-slate-500">/ {stage.targetDays}d</span>
                  </p>
                  <p
                    className={`text-[11px] font-semibold ${
                      stage.breachPct >= 35
                        ? 'text-[#FF5C77]'
                        : stage.breachPct >= 20
                        ? 'text-[#F2A900]'
                        : 'text-[#00F5D4]'
                    }`}
                  >
                    {stage.breachPct}% SLA breach
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* n8n Workflow Health & Node Inspector */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Workflow className="h-4 w-4 text-[#00F5D4]" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                n8n Automation Workflows Health
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              <span className="font-mono text-[#00F5D4] font-semibold">{totalRuns.toLocaleString()}</span> runs/week ·{' '}
              <span className="font-mono text-[#F2A900] font-semibold">{totalHoursSaved} hrs</span> saved/week
            </p>
          </div>
          <DataBadge type="simulated" label="Simulated n8n Telemetry" />
        </div>

        {/* Selected Workflow Node Flow */}
        <div className="card-surface-navy rounded-xl p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-base font-bold text-white">{selectedWf.name}</h4>
                <SeverityBadge level={selectedWf.status} />
              </div>
              <p className="mt-1 font-mono text-[11px] text-slate-400">
                Trigger: {selectedWf.trigger} · Category: {selectedWf.category}
              </p>
            </div>
            <div className="flex gap-4 font-mono text-xs tabular-nums">
              <div>
                <span className="block text-[10px] uppercase text-slate-400">Uptime</span>
                <span className="font-bold text-[#00F5D4]">{selectedWf.uptime}%</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-400">Latency</span>
                <span className="font-bold text-white">{selectedWf.avgLatencySec}s</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-400">Err Rate</span>
                <span className={selectedWf.errorRate > 2 ? 'font-bold text-[#FF5C77]' : 'font-bold text-[#F2A900]'}>
                  {selectedWf.errorRate}%
                </span>
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-200 leading-relaxed">{selectedWf.description}</p>

          {/* Visual n8n Node Chain */}
          <div className="mt-4 flex flex-wrap items-center gap-y-2.5 gap-x-2">
            {selectedWf.nodes.map((node, idx) => (
              <div key={node} className="inline-flex items-center gap-2 shrink-0">
                {idx > 0 && <ArrowRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />}
                <div className="flex items-center gap-1.5 rounded-lg border border-[#00F5D4]/25 bg-[#14161D] px-3 py-2 text-xs font-medium text-slate-100 shadow-sm whitespace-nowrap">
                  <Cpu className="h-3.5 w-3.5 text-[#00F5D4] shrink-0" />
                  {node}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-[#F2A900]/25 bg-[#F2A900]/10 px-3.5 py-2.5 text-xs text-slate-200">
            <strong className="text-[#F2A900]">Next Optimization: </strong>
            {selectedWf.improvementNote}
          </div>
        </div>

        {/* Workflow Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {N8N_WORKFLOWS.map((wf) => {
            const isSelected = wf.id === selectedWf.id
            return (
              <button
                key={wf.id}
                type="button"
                onClick={() => setSelectedWf(wf)}
                className={`text-left rounded-xl p-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#252630] border border-[#00F5D4]/60'
                    : 'card-surface hover:border-slate-500/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-white leading-snug">{wf.name}</span>
                  <SeverityBadge level={wf.status} />
                </div>
                <p className="mt-1 text-[11px] text-slate-400">{wf.category}</p>
                <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-2.5 font-mono text-[11px] tabular-nums">
                  <span className="text-slate-300">{wf.runsPerWeek.toLocaleString()} runs/wk</span>
                  <span className="text-[#00F5D4] font-semibold">{wf.hoursSavedPerWeek}h saved</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
