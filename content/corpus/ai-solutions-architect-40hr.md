# AI Solutions & Agent Architect (40 hours)

Design AI systems that survive production, audits and the next model release.

> Every company has an AI demo. Very few have an AI architecture. This is where architects are made.

## AI Solutions & Agent Architect Overview

- Course code: YOTO-ARCH-40
- Duration: 40 hours
- Format: 8 modules × 5 hours · architecture labs plus design reviews
- Level: Advanced
- Audience: Senior engineers, tech leads, architects, CTOs and pre-sales solution architects
- Prerequisites: 5+ years of software experience; familiarity with cloud and APIs.
- Career roles: AI Solutions Architect, Agent Architect, Head of AI Engineering, AI Pre-sales Architect
- Tools: LangGraph, Azure AI Foundry, AWS Bedrock, Vertex AI, Azure AI Search, Kubernetes, MCP, A2A, Graphify, LangSmith
- Trainer: [Srinivasan Ramanujam](profile.md#srinivasan-ramanujam)
- Method: [Reverse-Engineering Method](profile.md#teaching-methodology-reverse-engineering)
- PDF: /pdfs/ai-solutions-architect-40hr.pdf

## AI Solutions & Agent Architect Learning Outcomes

- Produce reference architectures for RAG, agents and multi-agent systems
- Make defensible build-vs-buy, model and framework decisions
- Design for security, compliance, cost and scale from Day 0
- Lead architecture reviews and AI governance boards

## AI Solutions & Agent Architect Module 1: AI Architecture Foundations

Duration: 5 hours.
Reverse-engineer first: Reverse-engineer the public architecture of a famous AI product.

Topics:
- Reference architectures: chatbot, RAG, agent, multi-agent
- Architecture decision records for AI
- Non-functional requirements: latency, cost, accuracy, safety
- The autonomy ladder and its risk profile

Hands-on lab: Draw and defend a reference architecture for a bank's AI assistant.
Break it and fix it: Double the traffic and halve the budget.
Deliverable: ADR pack

Concepts: [Agentic AI](concepts.md#agentic-ai), [RAG](concepts.md#rag), [Token Optimisation](concepts.md#token-optimisation)

## AI Solutions & Agent Architect Module 2: Model Strategy & LLM Gateway Design

Duration: 5 hours.
Reverse-engineer first: A multi-model gateway routing across five providers.

Topics:
- Model portfolio strategy
- Gateways, routing, fallbacks, caching
- Fine-tuning vs RAG vs prompting decision tree
- Open vs closed models and sovereignty (India context)

Hands-on lab: Design an LLM gateway with cost-aware routing.
Break it and fix it: The primary provider deprecates a model overnight.
Deliverable: Model strategy document

Concepts: [RAG](concepts.md#rag), [Token Optimisation](concepts.md#token-optimisation), [Prompt Engineering](concepts.md#prompt-engineering), [Fine-tuning](concepts.md#fine-tuning)

## AI Solutions & Agent Architect Module 3: Knowledge Architecture: RAG, GraphRAG & Context

Duration: 5 hours.
Reverse-engineer first: Graphify-built knowledge graph vs flat vector index on the same corpus.

Topics:
- Vector, keyword, hybrid and graph retrieval
- Knowledge graphs and Graphify for code and docs
- Context engineering and token budgets
- Freshness, ACLs and multi-tenant indexes

Hands-on lab: Measure token savings of graph-scoped context vs full context.
Break it and fix it: Retrieve across tenants and close the leak.
Deliverable: Knowledge architecture blueprint

Concepts: [RAG](concepts.md#rag), [Knowledge Graphs and Graphify](concepts.md#knowledge-graphs-and-graphify), [Token Optimisation](concepts.md#token-optimisation), [Vector Databases](concepts.md#vector-databases), [Evaluation](concepts.md#evaluation)

## AI Solutions & Agent Architect Module 4: Agent & Multi-Agent Architecture

Duration: 5 hours.
Reverse-engineer first: A production multi-agent trace with 40 steps.

Topics:
- Orchestration patterns and state design
- Tool and permission boundaries
- MCP / A2A interoperability
- Durable execution, retries, idempotency

Hands-on lab: Architect a supervisor-plus-specialists system with HITL checkpoints.
Break it and fix it: An agent calls a payment tool twice.
Deliverable: Agent system design

Concepts: [Agentic AI](concepts.md#agentic-ai), [MCP](concepts.md#mcp), [A2A](concepts.md#a2a), [Human-in-the-Loop](concepts.md#human-in-the-loop)

## AI Solutions & Agent Architect Module 5: Security, Privacy & Governance

Duration: 5 hours.
Reverse-engineer first: A real prompt-injection incident timeline.

Topics:
- OWASP LLM Top 10 and threat modelling
- PII, DPDP Act, data residency
- Guardrails, policy engines, audit
- AI governance boards and model risk management

Hands-on lab: Threat-model your Module 4 design.
Break it and fix it: Indirect injection via an uploaded PDF.
Deliverable: Threat model plus governance checklist

Concepts: [Guardrails and Security](concepts.md#guardrails-and-security), [Client Discovery](concepts.md#client-discovery)

## AI Solutions & Agent Architect Module 6: Evaluation & Quality Engineering

Duration: 5 hours.
Reverse-engineer first: An eval dashboard that blocked a bad release.

Topics:
- Offline and online evals
- LLM-as-judge calibration
- Quality gates in CI/CD
- Human feedback loops

Hands-on lab: Design an eval strategy for a regulated use case.
Break it and fix it: The judge model is biased toward long answers.
Deliverable: Eval strategy

Concepts: [Evaluation](concepts.md#evaluation), [LLMOps and MLOps](concepts.md#llmops-and-mlops)

## AI Solutions & Agent Architect Module 7: Scale, Cost & LLMOps Architecture

Duration: 5 hours.
Reverse-engineer first: A cloud bill that tripled in a month.

Topics:
- Token economics and FinOps for AI
- Caching layers and batching
- Self-hosting with vLLM / Ollama
- Observability architecture

Hands-on lab: Cut the cost of a reference system by 60% without quality loss.
Break it and fix it: A traffic spike during a product launch.
Deliverable: Cost model

Concepts: [Token Optimisation](concepts.md#token-optimisation), [LLMOps and MLOps](concepts.md#llmops-and-mlops)

## AI Solutions & Agent Architect Module 8: Architecture Review Board Capstone

Duration: 5 hours.
Reverse-engineer first: Past winning architecture reviews.

Topics:
- Presenting to CXOs
- Roadmaps: pilot → scale
- Vendor evaluation
- Leading AI platform teams

Hands-on lab: Defend a full enterprise AI architecture to a review board.
Break it and fix it: Live challenge questions from the panel.
Deliverable: Board-ready architecture pack

Concepts: [Evaluation](concepts.md#evaluation), [Client Discovery](concepts.md#client-discovery)

## AI Solutions & Agent Architect Capstone Projects

- Enterprise AI platform for a 5,000-employee IT services firm
- Sovereign on-prem copilot for a manufacturing group

## AI Solutions & Agent Architect Certification

One Yoto Certified AI Solutions Architect
