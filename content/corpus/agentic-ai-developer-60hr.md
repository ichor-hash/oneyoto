# Agentic AI Developer Program (60 hours)

From AI·ML·DL foundations to production multi-agent systems in 60 hours.

> Most 'Agentic AI courses' teach API calls. This one teaches architecture, the part that survives the next model release.

## Agentic AI Developer Program Overview

- Course code: YOTO-AGENT-60
- Duration: 60 hours
- Format: 12 modules × 5 hours · cohort or corporate · 70% hands-on
- Level: Intermediate → Advanced
- Audience: Software developers, data/ML engineers, tech leads and ambitious final-year students
- Prerequisites: Comfortable with Python and REST APIs. Modules 1–3 compress the AI·ML·DL foundations.
- Career roles: Agentic AI Engineer, GenAI / LLM Engineer, AI Engineer, AI Solutions Architect (track)
- Tools: Python, PyTorch, Hugging Face, LangChain, LangGraph, CrewAI, OpenAI Agents SDK, MCP, Groq, Ollama, ChromaDB, FAISS, Azure AI Search, LangSmith, Ragas, FastAPI, Docker, n8n, Claude Code
- Trainer: [Srinivasan Ramanujam](profile.md#srinivasan-ramanujam)
- Method: [Reverse-Engineering Method](profile.md#teaching-methodology-reverse-engineering)
- PDF: /pdfs/agentic-ai-developer-60hr.pdf

## Agentic AI Developer Program Learning Outcomes

- Explain the full AI stack from ML and DL to GenAI and Agentic AI, and choose the least-autonomous design that works
- Engineer prompts and structured outputs (ReAct, CoT, self-reflection, JSON schemas)
- Build production RAG: chunking, embeddings, hybrid search, reranking and citations
- Design stateful agents with LangGraph: tools, memory, checkpoints and human-in-the-loop
- Orchestrate multi-agent teams with CrewAI and the OpenAI Agents SDK, connected through MCP and A2A
- Evaluate, guard, observe and deploy agentic systems with cost and latency budgets

## Agentic AI Developer Program Module 1: AI · ML Foundations for Agent Builders

Duration: 5 hours.
Reverse-engineer first: A working agent that books a meeting. Learners peel it layer by layer down to the ML underneath.

Topics:
- The layered taxonomy: AI → ML → DL → NLP → GenAI → Agentic AI
- Supervised and unsupervised learning, evaluation metrics, overfitting
- Scikit-learn pipelines, and baselines vs models
- Where classical ML still beats LLMs (cost, latency, determinism)
- Data thinking: what is in the data, what is missing, what is suspicious

Hands-on lab: Build a ticket-priority classifier, later reused as a tool inside an agent.
Break it and fix it: Replace the classifier with an LLM call and compare cost, latency and consistency.
Deliverable: Deployed classifier tool with a JSON API

Concepts: [Agentic AI](concepts.md#agentic-ai), [Token Optimisation](concepts.md#token-optimisation), [Machine Learning](concepts.md#machine-learning), [Evaluation](concepts.md#evaluation)

## Agentic AI Developer Program Module 2: Deep Learning & Transformers Demystified

Duration: 5 hours.
Reverse-engineer first: A tiny GPT trained live on Thirukkural couplets, generating Tamil-style text.

Topics:
- Neural networks, backprop and PyTorch training loops
- Embeddings and vector spaces: meaning as geometry
- Attention, Transformer blocks and positional encoding
- Pre-training, fine-tuning, instruction tuning and RLHF/DPO
- Tokens, context windows, temperature, top-p, and why outputs vary

Hands-on lab: Visualise attention heads on a sentence and break tokenisation with Tamil and code.
Break it and fix it: Overflow the context window and observe the 'lost in the middle' effect.
Deliverable: Annotated mini-transformer notebook

Concepts: [Token Optimisation](concepts.md#token-optimisation), [Embeddings](concepts.md#embeddings), [Vector Databases](concepts.md#vector-databases), [Transformers](concepts.md#transformers), [Deep Learning](concepts.md#deep-learning), [Fine-tuning](concepts.md#fine-tuning)

## Agentic AI Developer Program Module 3: GenAI Foundations & Choosing an LLM

Duration: 5 hours.
Reverse-engineer first: The same question sent to five LLMs side by side, with different answers, costs and speeds.

Topics:
- Closed vs open models (GPT, Claude, Gemini, Llama, Mistral, Qwen, DeepSeek)
- LLM selection framework: quality, latency, cost, context, privacy, licence
- Inference providers: Groq, OpenAI, Anthropic, Azure AI Foundry, Ollama (local)
- Multimodal GenAI: vision, speech, image generation
- Hallucination: why it happens and system-level mitigations
- AI app builders (Lovable, Bolt, Replit Agent) and their place in prototyping

Hands-on lab: Build an LLM router that picks the cheapest model meeting a quality bar.
Break it and fix it: Ask about events after the model's training cutoff and document the hallucinations.
Deliverable: LLM selection scorecard for a real use case

Concepts: [Agentic AI](concepts.md#agentic-ai), [Token Optimisation](concepts.md#token-optimisation), [Transformers](concepts.md#transformers), [Azure AI Search](concepts.md#azure-ai-search), [Hallucination](concepts.md#hallucination)

## Agentic AI Developer Program Module 4: Prompt & Context Engineering

Duration: 5 hours.
Reverse-engineer first: A prompt that produces perfect JSON 100 times in a row. Learners reverse-engineer why it is so robust.

Topics:
- Zero-shot, few-shot, role and meta-prompting
- Reasoning patterns: Chain-of-Thought, ReAct, Self-Reflection, Tree-of-Thought
- Structured output with JSON Schema and Pydantic, plus function/tool calling
- Context engineering: what goes into the window, in what order, at what cost
- Prompt injection and jailbreaks: defensive prompting
- Prompt versioning and regression testing

Hands-on lab: Build a resume-to-JD matcher returning validated structured output.
Break it and fix it: Inject 'ignore previous instructions' inside a resume and harden the pipeline.
Deliverable: Versioned prompt library with tests

Concepts: [Token Optimisation](concepts.md#token-optimisation), [Prompt Engineering](concepts.md#prompt-engineering), [Machine Learning](concepts.md#machine-learning), [Guardrails and Security](concepts.md#guardrails-and-security)

## Agentic AI Developer Program Module 5: LangChain & RAG Fundamentals

Duration: 5 hours.
Reverse-engineer first: A chatbot that answers questions from a 200-page HR policy with citations.

Topics:
- LangChain building blocks: models, prompts, output parsers, runnables (LCEL)
- Document loaders and chunking strategies (fixed, recursive, semantic, structural)
- Embedding models and vector databases (ChromaDB, FAISS, pgvector)
- The RAG pipeline: retrieve → augment → generate → cite
- Memory: conversation buffers, summaries and long-term memory
- When RAG beats fine-tuning, and when it doesn't

Hands-on lab: Build a cited Q&A assistant over your college's or company's documents.
Break it and fix it: Starve retrieval with tiny chunks and watch grounded answers turn into fiction.
Deliverable: Working RAG app with source citations

Concepts: [LangChain](concepts.md#langchain), [RAG](concepts.md#rag), [Prompt Engineering](concepts.md#prompt-engineering), [Embeddings](concepts.md#embeddings), [Vector Databases](concepts.md#vector-databases), [Fine-tuning](concepts.md#fine-tuning)

## Agentic AI Developer Program Module 6: Advanced & Enterprise RAG

Duration: 5 hours.
Reverse-engineer first: Two RAG systems on the same data, one scoring 52% and the other 91% on an eval set. Learners find the difference.

Topics:
- Hybrid search (BM25 + vectors), reranking (cross-encoders) and query rewriting
- Parent–child, multi-vector and GraphRAG / knowledge-graph retrieval
- Token optimisation: graph-scoped context vs full-context stuffing (Graphify case study)
- Azure AI Search: indexes, skillsets, semantic ranker, security trimming
- RAG evaluation with Ragas: faithfulness, relevancy, context precision
- Caching, cost controls and latency budgets

Hands-on lab: Upgrade the Module 5 RAG with hybrid search plus reranking, and prove the gain with Ragas.
Break it and fix it: Introduce outdated documents and design a freshness strategy.
Deliverable: Eval report showing a measured improvement

Concepts: [RAG](concepts.md#rag), [Knowledge Graphs and Graphify](concepts.md#knowledge-graphs-and-graphify), [Token Optimisation](concepts.md#token-optimisation), [Vector Databases](concepts.md#vector-databases), [Evaluation](concepts.md#evaluation), [Guardrails and Security](concepts.md#guardrails-and-security), [Azure AI Search](concepts.md#azure-ai-search)

## Agentic AI Developer Program Module 7: LangGraph: Stateful Agentic Workflows

Duration: 5 hours.
Reverse-engineer first: A LangGraph agent with a visible graph that researches, drafts and asks a human for approval.

Topics:
- Chatbot vs workflow vs agent: the autonomy ladder
- LangGraph core: StateGraph, nodes, edges, conditional routing, reducers
- Tool calling, ToolNode and the ReAct agent loop
- Checkpointing, persistence, time-travel debugging
- Human-in-the-loop with interrupts (the maker–checker pattern)
- Streaming tokens and intermediate steps to a UI

Hands-on lab: Build a 'placement-officer agent' that screens resumes, schedules interviews and pauses for human approval.
Break it and fix it: Create an infinite tool-calling loop, then add recursion limits and guard edges.
Deliverable: LangGraph agent with HITL and persistence

Concepts: [Agentic AI](concepts.md#agentic-ai), [LangGraph](concepts.md#langgraph), [Token Optimisation](concepts.md#token-optimisation), [Human-in-the-Loop](concepts.md#human-in-the-loop)

## Agentic AI Developer Program Module 8: Multi-Agent Systems & Orchestration

Duration: 5 hours.
Reverse-engineer first: A three-agent 'AI team' (researcher, writer, critic) producing a market report.

Topics:
- Orchestration patterns: supervisor, hierarchical, swarm, plan-and-execute
- LangGraph multi-agent: subgraphs, handoffs, shared vs private state
- CrewAI: roles, goals, tasks, crews and flows
- OpenAI Agents SDK: agents, handoffs, guardrails, tracing
- Choosing a framework: trade-offs and lock-in
- Agent-to-agent communication and failure isolation

Hands-on lab: Rebuild the same AI team in LangGraph and CrewAI and compare control, cost and debuggability.
Break it and fix it: Let two agents disagree forever and design a termination and arbitration policy.
Deliverable: Framework comparison memo plus working multi-agent system

Concepts: [Agentic AI](concepts.md#agentic-ai), [LangGraph](concepts.md#langgraph), [Token Optimisation](concepts.md#token-optimisation), [CrewAI](concepts.md#crewai), [OpenAI Agents SDK](concepts.md#openai-agents-sdk), [A2A](concepts.md#a2a), [Guardrails and Security](concepts.md#guardrails-and-security)

## Agentic AI Developer Program Module 9: MCP, A2A & Tool Ecosystems

Duration: 5 hours.
Reverse-engineer first: Claude Code / Claude Desktop operating a real database through an MCP server built in class.

Topics:
- Model Context Protocol: servers, clients, tools, resources, prompts
- Building and securing an MCP server (auth, scopes, rate limits)
- Agent-to-Agent (A2A) protocol and agent cards; ANP, AP2 and UCP landscape
- Workflow automation with n8n plus agents
- AI pair-programming: Claude Code, Cursor, Copilot, skills and sub-agents
- Computer-use and browser agents: power and risk

Hands-on lab: Expose your RAG and classifier as MCP tools and use them from two different AI clients.
Break it and fix it: Attempt a tool-poisoning attack on your MCP server and patch it.
Deliverable: Published MCP server with documentation

Concepts: [Agentic AI](concepts.md#agentic-ai), [RAG](concepts.md#rag), [MCP](concepts.md#mcp), [A2A](concepts.md#a2a), [Prompt Engineering](concepts.md#prompt-engineering), [Machine Learning](concepts.md#machine-learning), [Workflow Automation (n8n)](concepts.md#workflow-automation-n8n), [AI Pair Programming (Claude Code)](concepts.md#ai-pair-programming-claude-code), [Client Discovery](concepts.md#client-discovery)

## Agentic AI Developer Program Module 10: Evaluation, Guardrails & Observability

Duration: 5 hours.
Reverse-engineer first: An agent that passes a demo and fails in production. Learners study its traces to find out why.

Topics:
- Evaluating agents: task success, trajectory evals, LLM-as-judge and its pitfalls
- Golden datasets, regression suites and CI for prompts and agents
- Guardrails: input/output validation, PII redaction, policy checks
- Observability: LangSmith / Langfuse traces, token and cost dashboards
- Responsible and secure AI: OWASP LLM Top 10, data governance
- Fintech and healthcare compliance mapping (RBAC, audit trails, maker–checker)

Hands-on lab: Add an eval suite plus guardrails to your LangGraph agent and gate deployment on it.
Break it and fix it: Red-team a classmate's agent and file reproducible bug reports.
Deliverable: Eval dashboard and red-team report

Concepts: [Agentic AI](concepts.md#agentic-ai), [LangGraph](concepts.md#langgraph), [Token Optimisation](concepts.md#token-optimisation), [Prompt Engineering](concepts.md#prompt-engineering), [Machine Learning](concepts.md#machine-learning), [Evaluation](concepts.md#evaluation), [Guardrails and Security](concepts.md#guardrails-and-security), [Human-in-the-Loop](concepts.md#human-in-the-loop), [LLMOps and MLOps](concepts.md#llmops-and-mlops), [Client Discovery](concepts.md#client-discovery)

## Agentic AI Developer Program Module 11: LLMOps & Production Deployment

Duration: 5 hours.
Reverse-engineer first: A one-click deployed agent API with autoscaling, logs and a cost alert.

Topics:
- Serving agents with FastAPI, LangGraph Platform and serverless
- Docker, CI/CD, secrets management and BYOK patterns
- Caching (semantic and prompt caching), batching, model fallbacks
- Token economics: cost per task, context budgets, graph-based context compression
- Local and open models with Ollama / vLLM for privacy-sensitive clients
- Monitoring drift, feedback loops and continuous improvement

Hands-on lab: Deploy your agent with BYOK, rate limiting, caching and a cost dashboard.
Break it and fix it: Kill the primary LLM provider mid-demo and make the fallback work.
Deliverable: Production-ready deployment with a runbook

Concepts: [Agentic AI](concepts.md#agentic-ai), [LangGraph](concepts.md#langgraph), [Token Optimisation](concepts.md#token-optimisation), [Prompt Engineering](concepts.md#prompt-engineering), [LLMOps and MLOps](concepts.md#llmops-and-mlops), [Client Discovery](concepts.md#client-discovery)

## Agentic AI Developer Program Module 12: Capstone: Ship an Agentic AI Product

Duration: 5 hours.
Reverse-engineer first: Past cohort capstones. Learners reverse-engineer what made the top ones win.

Topics:
- Problem discovery and AI-fit assessment (is an agent even needed?)
- Architecture review and design defence
- Build sprint with mentor checkpoints
- Demo-day storytelling for recruiters and clients
- Portfolio, GitHub and LinkedIn packaging for Agentic AI roles
- Career roadmap: Agentic AI Engineer → Architect → Consultant

Hands-on lab: Capstone build sprint with an industry panel review.
Break it and fix it: The panel changes one requirement live, as real clients do.
Deliverable: Deployed agentic product, architecture doc, demo video and LinkedIn launch post

Concepts: [Agentic AI](concepts.md#agentic-ai), [Client Discovery](concepts.md#client-discovery)

## Agentic AI Developer Program Capstone Projects

- AI Placement Officer: multi-agent screening, scheduling and feedback
- Enterprise Policy Copilot on Azure AI Search with security trimming
- Fintech KYC agent with maker–checker human-in-the-loop
- AI Sales Development Rep: research → personalise → draft → approve
- Hospital discharge-summary agent with guardrails and audit trail

## Agentic AI Developer Program Certification

One Yoto Certified Agentic AI Developer: module labs, eval-gated capstone and live panel defence.
