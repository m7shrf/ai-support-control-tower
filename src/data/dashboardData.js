// Data Architecture Notice:
// 1. PUBLIC_RATINGS contains approximate publicly reported rating benchmarks (checked Dec 2026)
//    summarized to contextualize the real-world UX gap across domestic-helper / visa platforms.
// 2. All internal operational KPIs, weekly series, visa pipeline durations, and n8n workflow stats
//    are SIMULATED DEMO METRICS designed purely to showcase AI Business & Data Analytics capabilities.
// 3. Feedback snippets are paraphrased illustrative themes inspired by public review patterns — not verbatim quotes.

export const PUBLIC_RATINGS = [
  {
    id: 'google-profile',
    channel: 'Google Main Profile',
    audience: 'Overall Brand / Acquisition',
    rating: 4.7,
    reviewCountLabel: '~16,000+ reviews',
    sentiment: 'positive',
    note: 'Strong brand perception driven by digital convenience, onboarding promise, and advisor sales touchpoints.',
    sourceTag: 'Public Reference',
  },
  {
    id: 'worker-app',
    channel: 'Worker App (AT App)',
    audience: 'Domestic Workers (Play Store)',
    rating: 4.1,
    reviewCountLabel: '~620+ reviews',
    sentiment: 'positive',
    note: 'Relatively healthy rating for document uploads, job matching visibility, and worker-side self-service.',
    sourceTag: 'Public Reference',
  },
  {
    id: 'trustpilot',
    channel: 'Trustpilot',
    audience: 'Mixed Post-Sale Employers',
    rating: 3.6,
    reviewCountLabel: '~350 reviews (3.5–3.7★)',
    sentiment: 'warning',
    note: 'Polarized feedback: praise for in-home trainers & helpful staff vs. complaints about bot loops and delays.',
    sourceTag: 'Public Reference',
  },
  {
    id: 'employer-app',
    channel: 'Employer App (Visas & Nannies)',
    audience: 'Active Clients (Play Store)',
    rating: 1.9,
    reviewCountLabel: '~390+ reviews',
    sentiment: 'critical',
    note: 'Major gap vs. 4.7★ headline score — heavily tied to AI chatbot frustration and stalled visa status visibility.',
    sourceTag: 'Public Reference',
  },
]

export const INTENT_OPTIONS = [
  'All Intents',
  'Visa & Renewal',
  'Worker Matching',
  'Billing & Contract',
  'In-Home Training',
  'General Inquiry',
]

export const CHANNEL_OPTIONS = [
  'All Channels',
  'In-App Chat',
  'WhatsApp Bot',
  'Email / Ticket',
]

export const WINDOW_OPTIONS = [
  { id: '12w', label: 'Last 12 Weeks', weeks: 12 },
  { id: '8w', label: 'Last 8 Weeks', weeks: 8 },
  { id: '4w', label: 'Last 4 Weeks', weeks: 4 },
]

// Simulated weekly operational dataset by intent (12 weeks: W1–W12)
export const WEEKLY_SERIES_BASE = [
  { week: 'W1', date: 'Oct 06', total: 4120, botResolved: 2380, humanEscalated: 1740, loopFlagged: 540, csat: 3.4, avgResHrs: 18.2, slaMet: 74 },
  { week: 'W2', date: 'Oct 13', total: 4280, botResolved: 2510, humanEscalated: 1770, loopFlagged: 575, csat: 3.3, avgResHrs: 19.0, slaMet: 72 },
  { week: 'W3', date: 'Oct 20', total: 4510, botResolved: 2690, humanEscalated: 1820, loopFlagged: 620, csat: 3.2, avgResHrs: 20.4, slaMet: 70 },
  { week: 'W4', date: 'Oct 27', total: 4390, botResolved: 2640, humanEscalated: 1750, loopFlagged: 590, csat: 3.3, avgResHrs: 19.1, slaMet: 73 },
  { week: 'W5', date: 'Nov 03', total: 4650, botResolved: 2810, humanEscalated: 1840, loopFlagged: 645, csat: 3.2, avgResHrs: 21.0, slaMet: 69 },
  { week: 'W6', date: 'Nov 10', total: 4720, botResolved: 2920, humanEscalated: 1800, loopFlagged: 668, csat: 3.1, avgResHrs: 21.8, slaMet: 68 },
  { week: 'W7', date: 'Nov 17', total: 4580, botResolved: 2840, humanEscalated: 1740, loopFlagged: 580, csat: 3.4, avgResHrs: 17.6, slaMet: 76 },
  { week: 'W8', date: 'Nov 24', total: 4840, botResolved: 3010, humanEscalated: 1830, loopFlagged: 540, csat: 3.5, avgResHrs: 16.4, slaMet: 78 },
  { week: 'W9', date: 'Dec 01', total: 5010, botResolved: 3140, humanEscalated: 1870, loopFlagged: 510, csat: 3.6, avgResHrs: 15.8, slaMet: 80 },
  { week: 'W10', date: 'Dec 08', total: 5190, botResolved: 3260, humanEscalated: 1930, loopFlagged: 495, csat: 3.7, avgResHrs: 14.9, slaMet: 82 },
  { week: 'W11', date: 'Dec 15', total: 5340, botResolved: 3390, humanEscalated: 1950, loopFlagged: 470, csat: 3.7, avgResHrs: 14.2, slaMet: 83 },
  { week: 'W12', date: 'Dec 22', total: 5480, botResolved: 3490, humanEscalated: 1990, loopFlagged: 452, csat: 3.8, avgResHrs: 13.7, slaMet: 84 },
]

// Multipliers so filtering by Intent or Channel yields realistic, coherent segments
export const INTENT_PROFILE = {
  'All Intents': { share: 1.0, deflectionBias: 1.0, loopBias: 1.0, resBias: 1.0, csatOffset: 0, slaOffset: 0, urgentPct: 18 },
  'Visa & Renewal': { share: 0.34, deflectionBias: 0.72, loopBias: 1.62, resBias: 1.48, csatOffset: -0.6, slaOffset: -11, urgentPct: 41 },
  'Worker Matching': { share: 0.24, deflectionBias: 0.88, loopBias: 1.15, resBias: 1.18, csatOffset: -0.2, slaOffset: -4, urgentPct: 22 },
  'Billing & Contract': { share: 0.17, deflectionBias: 0.94, loopBias: 1.05, resBias: 0.92, csatOffset: -0.1, slaOffset: 2, urgentPct: 15 },
  'In-Home Training': { share: 0.11, deflectionBias: 1.14, loopBias: 0.42, resBias: 0.56, csatOffset: +0.7, slaOffset: 10, urgentPct: 4 },
  'General Inquiry': { share: 0.14, deflectionBias: 1.24, loopBias: 0.38, resBias: 0.48, csatOffset: +0.4, slaOffset: 9, urgentPct: 3 },
}

export const CHANNEL_PROFILE = {
  'All Channels': { share: 1.0, deflectionBias: 1.0, loopBias: 1.0, resBias: 1.0 },
  'In-App Chat': { share: 0.48, deflectionBias: 0.96, loopBias: 1.22, resBias: 1.04 },
  'WhatsApp Bot': { share: 0.37, deflectionBias: 1.08, loopBias: 0.95, resBias: 0.86 },
  'Email / Ticket': { share: 0.15, deflectionBias: 0.78, loopBias: 0.45, resBias: 1.38 },
}

export const INTENT_BREAKDOWN = [
  { intent: 'Visa & Renewal', volume: 1863, deflectionPct: 46, loopRiskPct: 16.4, avgResHrs: 22.8, priority: 'Critical' },
  { intent: 'Worker Matching', volume: 1315, deflectionPct: 56, loopRiskPct: 10.2, avgResHrs: 15.6, priority: 'High' },
  { intent: 'Billing & Contract', volume: 932, deflectionPct: 62, loopRiskPct: 8.6, avgResHrs: 12.1, priority: 'Medium' },
  { intent: 'General Inquiry', volume: 767, deflectionPct: 81, loopRiskPct: 3.1, avgResHrs: 6.2, priority: 'Low' },
  { intent: 'In-Home Training', volume: 603, deflectionPct: 76, loopRiskPct: 2.8, avgResHrs: 7.4, priority: 'Low' },
]

// Voice of Customer (TourSights-inspired Aspect NLP Breakdown)
// Modeled illustrative proportions reflecting recurring public review themes
export const ASPECT_SENTIMENT = [
  {
    aspect: 'AI Chatbot & Escalation',
    positive: 18,
    neutral: 16,
    negative: 66,
    severity: 'Critical',
    volumeIndex: 92,
    themeSummary: 'Users praise fast initial replies for simple FAQs, but urgently complain about looping menus and inability to reach a human when deadlines are close.',
    recommendedFix: 'Deploy Loop-Guard router: auto-escalate to live advisor after 2 repeated intents or urgent keyword detection (visa expiry, passport, fine).',
    exampleTheme: '“Simple status questions work fine, but when a residency deadline is urgent, the bot repeats generic steps instead of connecting an advisor.”',
  },
  {
    aspect: 'Visa & Paperwork Processing',
    positive: 29,
    neutral: 19,
    negative: 52,
    severity: 'High',
    volumeIndex: 84,
    themeSummary: 'Core digital convenience is valued, yet stalled updates between document upload, typing, and medical/Emirates ID stages drive anxiety and repeat tickets.',
    recommendedFix: 'Build proactive milestone notifications in n8n (WhatsApp + App push) whenever a stage exceeds 80% of target SLA.',
    exampleTheme: '“Loved skipping typing-center queues at first, though unclear waiting times between medical check and approval forced multiple follow-ups.”',
  },
  {
    aspect: 'Worker Matching & Replacement',
    positive: 41,
    neutral: 22,
    negative: 37,
    severity: 'Medium',
    volumeIndex: 68,
    themeSummary: 'Families appreciate replacement flexibility, while mismatches in language, childcare experience, or schedule expectations trigger churn risk.',
    recommendedFix: 'Add structured pre-match preference scoring and capture structured feedback after week-1 check-in.',
    exampleTheme: '“Replacement policy is reassuring, though faster filtering by language and infant-care experience would save back-and-forth interviews.”',
  },
  {
    aspect: 'Billing & Contract Clarity',
    positive: 46,
    neutral: 24,
    negative: 30,
    severity: 'Medium',
    volumeIndex: 51,
    themeSummary: 'Transparent digital invoicing helps most clients, though refund timelines and renewal fee breakdowns generate avoidable escalation tickets.',
    recommendedFix: 'Surface interactive fee breakdown cards inside chat + automated refund stage tracker.',
    exampleTheme: '“Monthly invoices inside the app are convenient, but refund status updates could be clearer and more proactive.”',
  },
  {
    aspect: 'Human Advisor Support',
    positive: 68,
    neutral: 15,
    negative: 17,
    severity: 'Low',
    volumeIndex: 58,
    themeSummary: 'Once customers reach an actual human advisor, ratings rebound strongly — highlighting that routing speed, not agent quality, is the true bottleneck.',
    recommendedFix: 'Reserve human advisors for high-emotion / complex cases while passing full AI conversation summary into Jira/CRM.',
    exampleTheme: '“The moment a human advisor took over, they were polite, knowledgeable, and resolved the issue in one call.”',
  },
  {
    aspect: 'In-Home Training Quality',
    positive: 84,
    neutral: 10,
    negative: 6,
    severity: 'Strength',
    volumeIndex: 47,
    themeSummary: 'Consistent brand bright spot: professional trainers teaching cooking, cleaning, and childcare routines delight households and drive referrals.',
    recommendedFix: 'Automate post-training feedback prompts to invite satisfied clients to leave app store & Trustpilot reviews.',
    exampleTheme: '“The in-home trainer was fantastic — practical kitchen and organization tips that improved daily life immediately.”',
  },
]

// Simulated Conflict / Insight Explorer cards (mirroring TourSights analytical style)
export const INSIGHT_CARDS = [
  {
    id: 'rating-gap',
    tag: 'Verified Public Signal',
    severity: 'critical',
    title: 'The 2.8★ Acquisition vs. Post-Sale Rating Gap',
    metric: '4.7★ → 1.9★',
    body: 'The main Google profile sits around ~4.7★ (~16k reviews), while the employer mobile app ("Visas & Nannies") averages ~1.9★ (~390+ reviews) and Trustpilot sits around ~3.6★. Most post-sale anxiety happens inside the app — making AI chat & visa tracking the #1 leverage point.',
  },
  {
    id: 'deflection-paradox',
    tag: 'Operational Risk',
    severity: 'warning',
    title: 'High Deflection Without Escalation Guardrails Hurts Retention',
    metric: '16.4% Loop Risk',
    body: 'In the simulated model, Visa & Renewal accounts for 34% of chats yet drives over half of all bot-loop events. Deflection should be segmented: keep FAQs automated (80%+), but fast-track urgent legal/visa cases directly to human advisors.',
  },
  {
    id: 'trainer-halo',
    tag: 'Growth Lever',
    severity: 'positive',
    title: 'In-Home Training & Human Advisors Are Proven Review Magnets',
    metric: '84% Positive',
    body: 'Customers who reach a human advisor or complete an in-home training session show overwhelmingly positive sentiment. Triggering an automated n8n review-invite right after these moments can lift Trustpilot & Play Store trust organically.',
  },
]

// Simulated Visa & Operations Pipeline
export const VISA_PIPELINE = [
  { stage: '1. Document Upload', avgDays: 1.4, targetDays: 1.0, activeCases: 420, breachPct: 18, owner: 'App / Bot' },
  { stage: '2. Typing & Verification', avgDays: 3.8, targetDays: 2.0, activeCases: 512, breachPct: 44, owner: 'Ops Team' },
  { stage: '3. Medical & Emirates ID', avgDays: 4.9, targetDays: 3.5, activeCases: 386, breachPct: 37, owner: 'Gov / Field' },
  { stage: '4. Residency Approval', avgDays: 2.6, targetDays: 2.0, activeCases: 245, breachPct: 24, owner: 'Typing / Gov' },
  { stage: '5. Active Contract Handover', avgDays: 1.1, targetDays: 1.0, activeCases: 190, breachPct: 9, owner: 'Advisor + n8n' },
]

// Simulated n8n / Automation Workflows
export const N8N_WORKFLOWS = [
  {
    id: 'wf-loop-guard',
    name: 'AI Bot Loop-Guard & Smart Escalation',
    category: 'Chatbot Orchestration',
    status: 'Healthy',
    uptime: 99.6,
    runsPerWeek: 5480,
    avgLatencySec: 0.42,
    hoursSavedPerWeek: 64,
    errorRate: 0.4,
    trigger: 'Webhook: Every Inbound Chat Turn',
    nodes: ['Chat Webhook', 'Intent + Urgency LLM', 'Loop Counter (Redis)', 'Urgent Router', 'Jira P1 Ticket', 'Advisor Slack Alert'],
    description: 'Scores every turn for repeated intent, negative sentiment spikes, or visa-deadline keywords. Routes directly to a human with full transcript summary.',
    improvementNote: 'Adding Arabic/English dialect urgency synonyms lowers false-negative escalations by ~18% in testing.',
  },
  {
    id: 'wf-visa-sla',
    name: 'Visa Pipeline SLA Watchdog',
    category: 'Operations Automation',
    status: 'Warning',
    uptime: 98.1,
    runsPerWeek: 1840,
    avgLatencySec: 1.85,
    hoursSavedPerWeek: 42,
    errorRate: 1.9,
    trigger: 'Cron: Every 2 Hours',
    nodes: ['Postgres Query', 'SLA Threshold Check', 'WhatsApp Client Update', 'Ops Queue Escalation', 'Notion Daily Log'],
    description: 'Flags visa applications exceeding 80% of stage target SLA and sends proactive client status updates before they open a duplicate complaint chat.',
    improvementNote: 'Intermittent timeout on external typing-portal webhook (Stage 2) — add retry + dead-letter queue.',
  },
  {
    id: 'wf-doc-ocr',
    name: 'Passport & EID Pre-Check OCR',
    category: 'AI Document Ops',
    status: 'Healthy',
    uptime: 99.2,
    runsPerWeek: 1120,
    avgLatencySec: 2.34,
    hoursSavedPerWeek: 53,
    errorRate: 0.8,
    trigger: 'App Upload Event',
    nodes: ['S3 File Event', 'Vision OCR Parser', 'Expiry Validator', 'Missing-Field Bot Prompt', 'CRM Sync'],
    description: 'Validates uploaded passport scans, expiry dates (>6 months), and image clarity immediately, eliminating back-and-forth verification delays.',
    improvementNote: 'Low-light mobile scans drive 60% of OCR retries — add inline capture quality tip.',
  },
  {
    id: 'wf-review-nudge',
    name: 'Post-Training Review & Referral Nudge',
    category: 'Growth & CX',
    status: 'Healthy',
    uptime: 99.8,
    runsPerWeek: 610,
    avgLatencySec: 0.65,
    hoursSavedPerWeek: 14,
    errorRate: 0.2,
    trigger: 'Trainer Session Marked Complete',
    nodes: ['Completion Webhook', '2h Wait Node', 'CSAT Quick Poll', 'If ≥4★ → Play/Trustpilot', 'If ≤3★ → Recovery Call'],
    description: 'Captures peak satisfaction moments after in-home training sessions to balance public app-store sentiment and trigger rapid recovery on low ratings.',
    improvementNote: 'Top-performing workflow: converts ~24% of happy check-ins into fresh public reviews.',
  },
  {
    id: 'wf-jira-digest',
    name: 'Jira Bug & Friction Auto-Triage',
    category: 'Product Intelligence',
    status: 'Degraded',
    uptime: 94.7,
    runsPerWeek: 430,
    avgLatencySec: 3.12,
    hoursSavedPerWeek: 19,
    errorRate: 5.3,
    trigger: 'Escalated Chat Tagged "App Issue"',
    nodes: ['Tag Listener', 'LLM Deduplicator', 'Jira Issue Creator', 'Severity Scorer', 'Notion Weekly Brief'],
    description: 'Clusters repeated mobile-app complaints into deduplicated Jira tickets linked to real customer counts so engineering prioritizes high-impact fixes.',
    improvementNote: 'Jira API rate limit hit during Monday peak — switch to batched 15-minute upsert window.',
  },
  {
    id: 'wf-exec-brief',
    name: 'Weekly Executive AI Ops Digest',
    category: 'BI & Reporting',
    status: 'Healthy',
    uptime: 100,
    runsPerWeek: 12,
    avgLatencySec: 4.8,
    hoursSavedPerWeek: 9,
    errorRate: 0.0,
    trigger: 'Cron: Sunday 08:00 GST',
    nodes: ['Warehouse SQL', 'Anomaly Detector', 'Narrative Summarizer', 'Notion Page Update', 'Leadership Slack'],
    description: 'Publishes an automated Monday-ready brief covering deflection quality, bot-loop trend, SLA breaches, and top 3 emerging complaint themes.',
    improvementNote: 'Zero failures in 12 consecutive runs; ready to connect directly to Power BI dataset refresh.',
  },
]

// Simulated live escalation feed rows
export const LIVE_ESCALATION_QUEUE = [
  { id: 'ESC-9482', intent: 'Visa & Renewal', channel: 'In-App Chat', trigger: 'Keyword: "visa expiring" + 3 bot turns', waitMins: 4, slaMins: 10, risk: 'Critical', summary: 'Residency renewal medical pending >5 days; client requests human confirmation before weekend.' },
  { id: 'ESC-9479', intent: 'Visa & Renewal', channel: 'WhatsApp Bot', trigger: 'Loop Detected (Repeated status query x3)', waitMins: 7, slaMins: 10, risk: 'High', summary: 'Typing stage status unchanged since Thursday; client asking for timeline & fee fine coverage.' },
  { id: 'ESC-9475', intent: 'Worker Matching', channel: 'In-App Chat', trigger: 'Negative Sentiment Drop (-0.72)', waitMins: 12, slaMins: 20, risk: 'High', summary: 'Language preference mismatch reported after placement; requesting free replacement shortlist.' },
  { id: 'ESC-9471', intent: 'Billing & Contract', channel: 'Email / Ticket', trigger: 'Refund Status Unresolved >48h', waitMins: 18, slaMins: 30, risk: 'Medium', summary: 'Client received invoice confirmation but wants written breakdown of prorated deposit refund.' },
  { id: 'ESC-9468', intent: 'In-Home Training', channel: 'WhatsApp Bot', trigger: 'Reschedule Request (No Slot Found)', waitMins: 6, slaMins: 30, risk: 'Low', summary: 'Positive client asking to shift Saturday cooking trainer session by two hours.' },
]

export const ROADMAP_PHASES = [
  {
    phase: 'Days 1–30',
    title: 'Audit, Taxonomy & Quick Wins',
    accent: '#00F5D4',
    items: [
      'Unify chat logs, Jira tickets, and public reviews (Google, Trustpilot, Play Store) into a single aspect-tagged SQL schema.',
      'Measure true "Effective Deflection" (resolved without repeat contact in 72h) instead of raw bot-close rate.',
      'Ship Loop-Guard rule in n8n to auto-escalate urgent visa deadlines and 2+ repeated intents straight to human advisors.',
    ],
  },
  {
    phase: 'Days 31–60',
    title: 'Proactive Automation & Live BI',
    accent: '#F2A900',
    items: [
      'Deploy automated WhatsApp/App stage notifications whenever a visa step hits 80% of target SLA.',
      'Build live Power BI / Web Control Tower synced daily to Notion & leadership Slack digests.',
      'Launch post-training review nudges (positive → store review; ≤3★ → instant recovery advisor task).',
    ],
  },
  {
    phase: 'Days 61–90',
    title: 'Predictive Ops & Quality Loops',
    accent: '#60A5FA',
    items: [
      'Train churn & SLA-breach risk models (LightGBM / XGBoost) to flag at-risk clients before they escalate.',
      'Cluster recurring complaint spikes into prioritized Jira epics with quantified ticket-volume impact.',
      'Close the loop with weekly executive reviews tracking Employer App rating recovery and cost-per-resolved-case.',
    ],
  },
]
