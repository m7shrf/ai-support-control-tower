# AI Support Control Tower

Interactive web analytics prototype designed for **AI Business / Data Analyst** operations on high-volume domestic-staffing and visa-automation platforms.

Built with **React + Vite + Tailwind CSS + Recharts** in a minimal high-contrast dark theme (`#0F1117`, `#1E1E24`, `#000080`, `#F2A900`, `#00F5D4`).

## Dashboard Tabs
- **Overview** — Public rating gap benchmark (Google profile vs. Worker App vs. Trustpilot vs. Employer App), KPI cards, 12-week AI deflection vs. escalation & bot-loop trend, executive findings, and intent loop-risk breakdown.
- **AI Chatbot Lab** — Interactive **Loop-Guard Escalation Simulator** (toggle rules, adjust max bot turns before escalation, urgency keyword bypass) + intent risk chart + filterable auto-escalation queue.
- **Voice of Customer** — Aspect-based NLP sentiment explorer modeled on recurring public review themes (mirroring the TourSights capstone methodology) with paraphrased examples and recommended automation fixes.
- **Visa SLA & n8n** — Stage-by-stage visa processing bottleneck chart vs. target SLA + interactive **n8n Workflow Health & Node Inspector**.
- **90-Day Plan** — Presenter-ready 30/60/90-day execution roadmap + data transparency breakdown.

## Data Transparency
Every chart explicitly labels its data source:
- **Public Reference** — Approximate publicly visible rating benchmarks reviewed Dec 2026.
- **Public Themes · Modeled** — Recurring customer review themes represented with modeled proportions and paraphrased examples (not scraped counts or verbatim quotes).
- **Simulated Demo Metrics** — Synthetic operational KPIs, weekly volumes, SLA durations, and n8n workflow telemetry built solely to showcase dashboard architecture and decision modeling.

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

Created by **Mohammed Ashraf (`m7shrf`)**.
