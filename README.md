# ISO 56001:2024 GAP Analysis & Self-Assessment Tool (IMS)

<p align="center">
  <strong>Free, Open-Source Innovation Management System (ISO 56001:2024) GAP Analysis, Compliance Readiness &amp; Audit Checklist Web App — 94 Requirements Across Clauses 4–10, Dual Firm/Consultant Modes, Zero-Server Local Privacy.</strong>
</p>

<p align="center">
  <b>English 🇬🇧</b> • <a href="README.tr.md"><b>Türkçe 🇹🇷</b></a>
</p>

<p align="center">
  <a href="https://netizen4-bit2.github.io/iso56001-gap/"><img src="https://img.shields.io/badge/Live_Web_App-Open_Tool-16A34A?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Live Web App"></a>
  <a href="https://github.com/netizen4-bit2/iso56001-gap/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="MIT License"></a>
  <a href="https://opencollective.com/alpai"><img src="https://img.shields.io/badge/Open_Collective-Support-3385FF?style=for-the-badge&logo=open-collective&logoColor=white" alt="Open Collective"></a>
  <a href="https://www.patreon.com/netizen4_bit"><img src="https://img.shields.io/badge/Patreon-Support-F96854?style=for-the-badge&logo=patreon&logoColor=white" alt="Patreon"></a>
  <a href="https://www.linkedin.com/in/nihatkasim"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
</p>

---

## 🌐 Live Demo (Zero Installation Required)

👉 **[Launch ISO 56001:2024 GAP Analysis Web App](https://netizen4-bit2.github.io/iso56001-gap/)**

*(Runs 100% locally in your browser via `localStorage` — no account, no Docker, no database, and zero corporate data sent to any server.)*

---

## 🎯 What Is This Tool?

**ISO 56001:2024** is the international certifiable requirements standard for an **Innovation Management System (IMS)** (building on **ISO 56002** guidance and **ISO/TR 56004** assessment frameworks under the **Annex SL** high-level structure).

Most organizations and management consultants rely on clunky spreadsheets or costly enterprise GRC suites just to run an initial readiness check. **ISO 56001 GAP** turns the full **94 requirements across Clauses 4–10** into a fast, zero-backend, privacy-first web self-assessment and consulting workstation.

---

## ✨ Key Features

| Capability | Details |
| :--- | :--- |
| **Complete ISO 56001:2024 Scope** | Covers all **94 auditable requirements** across **Clauses 4–10** (Context, Leadership, Planning, Support, Operation, Performance Evaluation, Improvement). |
| **Dual Mode UX (Firm & Consultant)** | **Firm Mode (`Firma Modu`)**: Plain-language questions + *"Not Sure (`?`)"* option for executives & internal teams.<br>**Consultant Mode (`Danışman Modu`)**: Full ISO 56001 standard requirements, auditor prompts, evidence logging, gap descriptions, priorities, owners, and target dates. |
| **Executive Summary & Radar Charts** | Auto-calculated clause maturity averages (0–4 scale), overall compliance %, readiness status (**Ready ≥85% · Close ≥60% · Work Needed ≥30% · Critical <30%**), interactive **Chart.js Radar & Distribution charts**, and **Top 3 Priority Steps**. |
| **Evidence Confidence KPI** | Tracks what percentage of high scores (3–4) are actually backed by documented evidence to prevent self-assessment optimism bias. |
| **Automated Action Plan & Budgeting** | Automatically pulls every requirement scored `0–2` (or with an identified gap) into a certification roadmap with **status, progress %, effort (person-days), and cost tracking**. |
| **Multi-Company Record Manager** | Consultants can store, switch, duplicate, and manage assessments for multiple client organizations locally in one browser. |
| **Full Export & Portability** | One-click **Excel (`.xlsx`)** workbook export, **PDF / Print** executive report, **JSON Save/Load** backup across devices, and **Email summary** sharing. |
| **100% Browser-Local Privacy** | Zero backend server, zero telemetry, zero login. Confidential client audit data never leaves your computer. |

---

## 📊 Clauses Covered (Annex SL Structure)

1. **Clause 4** — Context of the Organization
2. **Clause 5** — Leadership & Innovation Culture
3. **Clause 6** — Planning, Risks, Opportunities & Innovation Portfolios
4. **Clause 7** — Support, Resources, Competence, Tools & Documented Information
5. **Clause 8** — Operation (Idea-to-Value Innovation Processes)
6. **Clause 9** — Performance Evaluation, Internal Audit & Management Review
7. **Clause 10** — Improvement & Nonconformity Management

---

## 📁 Project Files

| File | Purpose |
| :--- | :--- |
| `index.html` | Semantic HTML structure, SEO & Schema.org metadata, UI layout |
| `style.css` | Responsive light/dark theme styling and print/PDF stylesheet |
| `app.js` | Scoring engine, Dual Mode switcher, Chart.js radar/bar charts, multi-firm storage, `.xlsx`/JSON export |
| `data.js` | Structured 94-requirement ISO 56001:2024 question bank (generated from Excel template) |
| `extract.py` | Python utility to regenerate `data.js` from an updated `.xlsx` assessment template |

---

## 💻 Run Locally or Customize Question Bank

### Run Locally (No Build Step Required)
```bash
git clone https://github.com/netizen4-bit2/iso56001-gap.git
cd iso56001-gap
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

### Regenerate `data.js` from Excel Template
```bash
pip install openpyxl
python extract.py ISO56001_GAP_Analizi_Sablonu.xlsx
```

---

## 🖥️ Pair with ALP AI Agentic Terminal for Local Audit Workflows

Want to turn your exported ISO 56001 `.json` or `.xlsx` gap report into draft policies, SOPs, and executive presentations **100% privately on your own computer**?

Run **[ALP (Agentic Local Processing) Terminal](https://github.com/netizen4-bit2/alpai)** — an open-source, zero-telemetry desktop AI agent & FastMCP client supporting offline **Ollama** models and BYOK cloud LLMs (**Gemini, DeepSeek, Groq, OpenRouter**):
* 🔗 **[Download ALP Terminal v1.8 (Windows Setup & macOS DMG)](https://github.com/netizen4-bit2/alpai/releases/tag/v1.8)**

---

## ☕ Sponsor & Support Open-Source Development

This ISO 56001:2024 GAP Analysis tool is free, open-source, and independently maintained with zero paywalls or tracking.

If this tool helps your organization prepare for ISO 56001 certification or accelerates your consulting audits, consider sponsoring ongoing development (English UI localization, Annex SL ISO 9001/27001 cross-mapping, and new compliance templates):

<p align="center">
  <a href="https://opencollective.com/alpai">
    <img src="https://img.shields.io/badge/Open_Collective-Sponsor_on_Open_Collective-3385FF?style=for-the-badge&logo=open-collective&logoColor=white" alt="Sponsor on Open Collective"/>
  </a>
  &nbsp;&nbsp;
  <a href="https://www.patreon.com/netizen4_bit">
    <img src="https://img.shields.io/badge/Patreon-Support_on_Patreon-F96854?style=for-the-badge&logo=patreon&logoColor=white" alt="Support on Patreon"/>
  </a>
</p>

* 🌐 **Sponsor on Open Collective (Credit Card / Apple Pay / Invoice):** [opencollective.com/alpai](https://opencollective.com/alpai)
* 💖 **Back Ongoing Development on Patreon:** [patreon.com/netizen4_bit](https://www.patreon.com/netizen4_bit)
* 💼 **ISO 56001 Consulting, Custom GRC Tools & Enterprise Inquiries:** [LinkedIn (Nihat Kasim)](https://www.linkedin.com/in/nihatkasim)

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for full details.

Copyright © 2026 [netizen4-bit2](https://github.com/netizen4-bit2).
