<div align="center">
  <a href="https://lindowlabs.dev/">
    <img src="./assets/lindow-labs-icon.svg" alt="Lindow Labs" width="72" height="72" />
  </a>
  <h1>Lindow Labs</h1>
  <p><strong>Tyler Lindow (@tlindow)</strong> · Engineering Manager, Applied AI · Founder of Tinker</p>

  <p>
    <a href="https://lindowlabs.dev/"><img src="https://img.shields.io/badge/Site-lindowlabs.dev-4F46E5?style=flat-square&logo=google-chrome&logoColor=white" alt="lindowlabs.dev" /></a> <a href="./resume/Tyler_Lindow_Resume.pdf"><img src="https://img.shields.io/badge/Resume-PDF-2D5A3D?style=flat-square" alt="Resume (PDF)" /></a>
    <a href="https://www.linkedin.com/in/tlindow/"><img src="https://img.shields.io/badge/LinkedIn-Tyler%20Lindow-FACC15?style=flat-square&logo=linkedin&logoColor=000" alt="LinkedIn" /></a>
    <a href="https://github.com/lindow-labs"><img src="https://img.shields.io/badge/Org-lindow--labs-2D5A3D?style=flat-square&logo=github&logoColor=white" alt="lindow-labs org" /></a>
    <a href="./exercises/README.md"><img src="https://img.shields.io/badge/Technical%20Labs-exercises%2F-4ADE80?style=flat-square&logo=git&logoColor=000" alt="Technical Labs" /></a>
    <img src="https://img.shields.io/badge/Typing%20Coverage-10.64%25%20PASS%20(%E2%89%A510%25)-10B981?style=flat-square" alt="Typing Coverage 10.64% PASS" />
  </p>
</div>

<!-- coverage-bar:start -->
```text
█████████░ 89.36% AI · 10.64% hand
```
<!-- coverage-bar:end -->
<sub>Generated from the typing-coverage linter. Regenerate with <code>make coverage-bar</code>.</sub>

---

### 👤 Now

- **Role:** Engineering manager who makes software reliable in production. Founder of Tinker at Lindow Labs.
- **Looking for:** Engineering manager roles in applied AI and fintech, especially forward deployed and solutions engineering teams.
- **Location:** San Diego, CA 📍 · Relocating to San Francisco
- **Pronouns:** he/him
- **Supports:** 🏳️‍🌈 LGBTQ+ · 👩 Women in Tech · ✊🏾 BIPOC · ♿ Differently Abled

---

### 🛠️ Building: Tinker

Tinker is an AI tool in beta that helps engineers understand a codebase before they change it. It asks questions about real code, checks the answers and can draft a pull request from them. I'm the founder and sole engineer, and so far I've used it on my own repositories.

- **Platforms:** web, Mac and iOS (TestFlight beta), built on the Claude Agent SDK.
- **Evaluation:** I tested my own model for tracking what a learner understands on 2,303 cases from a public education dataset. It scored 55.8% and simple logistic regression scored 70.7%, so I dropped mine.
- **Production:** I moved the production database from Neon to PlanetScale. The first two attempts stopped before copying data. The third copied and verified all 58 tables in 14 seconds.

Code lives in the [lindow-labs](https://github.com/lindow-labs) org.

---

### 📈 Before Tinker: Affirm (2019 to 2026)

Grew a team from 1 to 9 engineers across Affirm's merchant and partner platforms.

- Raised roadmap time from ~10-20% to 50%+, in part by coaching support to resolve questions without my engineers.
- Raised Merchant Portal availability from ~99.7% to 99.9% in Q4 2025, with zero Black Friday / Cyber Monday incidents.
- Cut outage detection at higher-transaction merchants from ~1 hour to under 5 minutes with per-merchant dashboards and alerting.
- Unblocked Affirm's launch as QuickBooks Payments' exclusive pay-over-time partner; my team shipped 3 production fixes and the partnership ramped in Q1 2026.

---

### 🧠 How I work

1. **Reliability anchored to the business.** Clear data ownership and domain boundaries, then observability, alerting and on-call that catch problems before customers do.
2. **Evals over opinions.** Measure against real baselines and let the results decide what gets built next.
3. **Capture the why.** Decisions, trade-offs and context belong next to the code, so the next engineer (or agent) inherits the reasoning and not just the diff.
4. **The Embodiment Axiom**  
   > *"As software engineers, typing IS learning. When we type, we embody the code, the software. If we outsource our typing, we outsource our learning."*  

---

### 🧪 Technical Labs (`exercises/`)

Personal system-design and craft labs. Practice, not production work.

- [`proto-learning/`](./exercises/proto-learning/): Protobuf & gRPC B2B settlements, precision money, streaming RPCs
- [`nextjs-learning/`](./exercises/nextjs-learning/): Next.js App Router streaming ledger, RSC boundaries, server actions
- [`realtime-deal-room/`](./exercises/realtime-deal-room/): Polling vs. SSE vs. WebSockets for live syndicated deal rooms
- [`rest-api-trading/`](./exercises/rest-api-trading/): REST stock trading APIs, idempotency keys, IDOR security prevention

---

### 💭 Opinions

```bash
export WORKFLOW="Mac + Cursor + Claude Code"
export AI="Anthropic API • Claude Agent SDK • MCP • evals before features"
export HOSTING="Vercel"
export FRONTEND="Next.js • React • TypeScript"
export DATA_WAREHOUSE="Snowflake"
export COMMUNITY="Luma > Meetup"
```
