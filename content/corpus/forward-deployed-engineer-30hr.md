# Forward Deployed Engineer (FDE) (30 hours)

Take a real problem. Decide if AI fits. Build it, deploy it, and explain it to the people who own the problem.

> The fastest-rising AI role in the world isn't just a coder. It is the engineer who can sit with a client on Monday and ship by Friday.

## Forward Deployed Engineer (FDE) Overview

- Course code: YOTO-FDE-30
- Duration: 30 hours
- Format: 6 modules × 5 hours · intensive · 40% of the grade is non-code (discovery, communication, judgement)
- Level: Intermediate → Advanced
- Audience: Developers, solution engineers, consultants and AI engineers who want client-facing AI delivery roles
- Prerequisites: Python, APIs and basic LLM/RAG exposure (or the Agentic AI Developer program).
- Career roles: Forward Deployed Engineer, AI Solutions Engineer, AI Deployment Strategist, Customer AI Engineer
- Tools: Python, LangGraph, RAG stack, MCP, FastAPI, Docker, Azure / AWS / GCP, n8n, LangSmith, Claude Code, Miro / whiteboarding
- Trainer: [Srinivasan Ramanujam](profile.md#srinivasan-ramanujam)
- Method: [Reverse-Engineering Method](profile.md#teaching-methodology-reverse-engineering)
- PDF: /pdfs/forward-deployed-engineer-30hr.pdf

## Forward Deployed Engineer (FDE) Learning Outcomes

- Run a client discovery workshop and convert pain into a scoped AI use case
- Decide whether AI fits, and choose the least-autonomous design that solves the problem
- Prototype in 48 hours on the client's real data with evaluation from Day 1
- Integrate with enterprise systems (APIs, SSO, data platforms) securely
- Deploy, measure adoption and ROI, and hand over with a runbook
- Communicate trade-offs to executives, engineers and end users

## Forward Deployed Engineer (FDE) Module 1: The FDE Mindset & Client Discovery

Duration: 5 hours.
Reverse-engineer first: A real failed AI project post-mortem. Learners reverse-engineer where discovery went wrong.

Topics:
- What FDEs do and why the role is rising: Palantir, OpenAI and Anthropic-style deployment
- The Yoto Loop for clients: Learn · Build · Break · Fix · Explain
- Stakeholder mapping: sponsor, owner, user, blocker
- Discovery interviews, process shadowing and pain quantification
- AI-fit assessment: when a rule, a script or a spreadsheet beats AI
- Writing the one-page problem statement and success metrics

Hands-on lab: Role-play discovery with a 'client' (a building-infrastructure firm) and produce a scoped brief.
Break it and fix it: The client gives contradictory requirements. Practise negotiating scope.
Deliverable: Signed-off problem statement and success metrics

Concepts: [Evaluation](concepts.md#evaluation), [LLMOps and MLOps](concepts.md#llmops-and-mlops), [Client Discovery](concepts.md#client-discovery)

## Forward Deployed Engineer (FDE) Module 2: Rapid Prototyping on Real Data

Duration: 5 hours.
Reverse-engineer first: A 48-hour prototype that won a pilot. Learners trace every shortcut it took and why.

Topics:
- Data access reality: exports, APIs, PII, permissions
- Choosing the stack fast: RAG vs agent vs workflow vs classical ML
- Vibe-coding responsibly with Claude Code / Cursor (and where it breaks)
- Thin-slice architecture: one user, one workflow, end to end
- Evaluation from Day 1: golden questions from the client
- Demo scripts that build trust without over-promising

Hands-on lab: Build a working thin-slice prototype on a provided messy enterprise dataset.
Break it and fix it: Real data arrives with 30% missing fields. Adapt the prototype.
Deliverable: Live prototype plus an evaluation baseline

Concepts: [Agentic AI](concepts.md#agentic-ai), [RAG](concepts.md#rag), [Machine Learning](concepts.md#machine-learning), [Evaluation](concepts.md#evaluation), [Guardrails and Security](concepts.md#guardrails-and-security), [AI Pair Programming (Claude Code)](concepts.md#ai-pair-programming-claude-code), [Client Discovery](concepts.md#client-discovery)

## Forward Deployed Engineer (FDE) Module 3: Enterprise Integration & Security

Duration: 5 hours.
Reverse-engineer first: An agent wired into email, CRM and a ticketing system through MCP.

Topics:
- Integration patterns: REST, webhooks, event queues, MCP servers
- Identity and access: SSO, RBAC, security trimming, least privilege
- Data residency, PII handling, audit logging (DPDP Act awareness for India)
- Human-in-the-loop as a control: maker–checker for regulated workflows
- Cloud deployment choices: Azure AI Foundry, AWS Bedrock, GCP Vertex, on-prem / Ollama
- Cost and token budgets per workflow

Hands-on lab: Integrate the prototype with a mock CRM via MCP, with role-based access.
Break it and fix it: A junior user asks for executive-only data. Prove the system refuses.
Deliverable: Integration architecture and security checklist

Concepts: [Token Optimisation](concepts.md#token-optimisation), [MCP](concepts.md#mcp), [Guardrails and Security](concepts.md#guardrails-and-security), [Human-in-the-Loop](concepts.md#human-in-the-loop), [LLMOps and MLOps](concepts.md#llmops-and-mlops), [Azure AI Search](concepts.md#azure-ai-search)

## Forward Deployed Engineer (FDE) Module 4: Ship, Measure & Iterate in the Field

Duration: 5 hours.
Reverse-engineer first: A dashboard of a deployed agent showing adoption, failures and cost per task.

Topics:
- Production hardening: retries, fallbacks, rate limits, timeouts
- Observability and feedback loops with real users
- Measuring adoption, time saved and ROI
- Failure triage: retrieval failure vs reasoning failure vs data failure
- Change management: training the client's team
- Runbooks and handover documentation

Hands-on lab: Run a simulated week-1 production incident and fix the root cause, not the symptom.
Break it and fix it: Usage drops 60% in week 2. Diagnose the human reason.
Deliverable: Incident report plus ROI one-pager

Concepts: [RAG](concepts.md#rag), [Evaluation](concepts.md#evaluation), [Client Discovery](concepts.md#client-discovery)

## Forward Deployed Engineer (FDE) Module 5: Communication, Storytelling & Executive Presence

Duration: 5 hours.
Reverse-engineer first: Two demos of the same system, one that closes the deal and one that loses it.

Topics:
- Explaining AI trade-offs to CXOs, engineers and end users
- Architecture diagrams that non-engineers understand
- Writing proposals, SOWs and pilot-to-production plans
- Handling objections: hallucination, cost, job loss, security
- Pricing and scoping AI engagements
- Building your personal brand as an FDE (LinkedIn, portfolio)

Hands-on lab: Present your prototype to a mock board of directors (aged 45–55, first AI exposure).
Break it and fix it: The CFO asks 'What if it's wrong?' Answer in 30 seconds.
Deliverable: Executive deck plus a recorded 5-minute pitch

Concepts: [Token Optimisation](concepts.md#token-optimisation), [Guardrails and Security](concepts.md#guardrails-and-security), [Hallucination](concepts.md#hallucination), [Client Discovery](concepts.md#client-discovery)

## Forward Deployed Engineer (FDE) Module 6: FDE Capstone: Client Engagement Simulation

Duration: 5 hours.
Reverse-engineer first: A complete engagement artefact pack from a past simulation, reverse-engineered as a template.

Topics:
- End-to-end simulated engagement: discovery → prototype → integrate → present
- Panel review by engineers and business evaluators
- Weighted rubric: 60% technical, 40% non-code (discovery, judgement, communication)
- Portfolio case-study write-up
- FDE interview preparation: system design plus client scenarios
- 90-day FDE career plan

Hands-on lab: Full engagement simulation in teams, with one industry brief per team.
Break it and fix it: Mid-capstone, the 'client' changes priorities.
Deliverable: Engagement pack, deployed demo and case study

Concepts: [Evaluation](concepts.md#evaluation), [Client Discovery](concepts.md#client-discovery)

## Forward Deployed Engineer (FDE) Capstone Projects

- Building-infrastructure firm: AI maintenance-ticket triage agent
- Manufacturing (auto components): supply-chain exception agent
- HR shared services: policy copilot with HITL escalation

## Forward Deployed Engineer (FDE) Certification

One Yoto Certified Forward Deployed Engineer: weighted rubric (40% non-code) and panel-reviewed engagement simulation.
