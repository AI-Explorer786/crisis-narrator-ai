# CrisisNarrator AI

> **Build with context. Ship with confidence.** — An Atlassian Forge app (Jira Issue Panel + Rovo Agent) that turns chaotic incident tickets and scattered comments into clear, human-verified stories for developers and stakeholders.

## 🎥 Demo Video
Watch the live demo on YouTube: [CrisisNarrator AI - Codegeist 2026 Demo](https://youtu.be/WGNRVY7CTWk?si=sMI7yCTp7ndAo4p5.)

## 🚀 Overview
During critical production incidents and outages, Jira tickets quickly become noisy threads of raw logs, rollback notes, and urgent questions from support teams. **CrisisNarrator AI** reads live Jira issue details and comment threads to synthesize three structured narratives in one click:

1. **Developer Technical Timeline & Root Cause:** Connects fragmented comment updates into a chronological engineering brief.
2. **Human-Verified Stakeholder Update (Draft):** Translates technical jargon into a calm, clear update for managers and clients—enforcing a **Human-in-the-Loop safety check** before external sharing.
3. **Post-Mortem & Prevention Lesson:** Captures an actionable takeaway to prevent similar regressions in future releases.

## 🛠️ Architecture & Tech Stack
- **Platform:** Atlassian Forge (Node.js 22 runtime)
- **Modules:**
  - `jira:issuePanel` — Native Forge UI Kit panel inside Jira issues (`@forge/react`, `@forge/bridge`, `@forge/resolver`)
  - `rovo:agent` & `action` — Assignable Rovo Agent (`CrisisNarrator`) backed by `fetch-jira-context`
- **API & Security:** Jira REST API v3 (`read:jira-work` scope) with recursive Atlassian Document Format (ADF) parsing and zero external data egress (**Runs on Atlassian** eligible).

## 📂 Project Structure
```text
├── manifest.yml            # Forge app modules, permissions, and runtime config
├── src/
│   ├── index.js            # Backend resolver, Jira REST API v3 client, and ADF parser
│   └── frontend/
│       └── index.jsx       # Native Forge UI Kit issue panel component
└── package.json            # Dependencies (@forge/api, @forge/react, @forge/resolver)
```

## ⚙️ Setup & Deployment
```bash
npm install
forge deploy -e production
forge install
```

## 🏆 Hackathon Submission
Built for **Codegeist 2026** under the **Apps for Software Teams** category (eligible for **Best Agents - Rovo/Assignable agents**).
