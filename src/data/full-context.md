<!-- file: ai-ml-dl-mastery-40hr.md -->
# AI · ML · DL Mastery (40 hours)

Predict first. Explain later. Ship a model that works.

> Most AI courses start with definitions. This one starts with a working model in your hands in the first 20 minutes, then we take it apart.

## AI · ML · DL Mastery Overview

- Course code: YOTO-AIML-40
- Duration: 40 hours
- Format: 5 days × 8 hours or 10 weekends × 4 hours · 70% hands-on
- Level: Beginner → Intermediate
- Audience: Engineering students, freshers, career switchers, and developers moving into AI
- Prerequisites: Basic Python (variables, loops, functions). A pre-course primer notebook is provided.
- Career roles: Machine Learning Engineer, Data Scientist, AI Engineer (Associate)
- Tools: Python, NumPy, Pandas, scikit-learn, PyTorch, Hugging Face, Streamlit, FastAPI, Google Colab, GitHub
- Trainer: [Srinivasan Ramanujam](profile.md#srinivasan-ramanujam)
- Method: [Reverse-Engineering Method](profile.md#teaching-methodology-reverse-engineering)
- PDF: /pdfs/ai-ml-dl-mastery-40hr.pdf

## AI · ML · DL Mastery Learning Outcomes

- Explain the AI → ML → DL → NLP → GenAI → Agentic AI stack with a single layered diagram
- Build, evaluate and tune classical ML models with scikit-learn on real, messy data
- Train neural networks and CNNs in PyTorch and diagnose over/under-fitting from curves
- Understand embeddings, attention and transformers well enough to debug them
- Deploy a model as an API with a simple UI and defend design choices in a live panel

## AI · ML · DL Mastery Module 1: The AI Landscape — Reverse-Engineered

Duration: 5 hours.
Reverse-engineer first: A live spam filter, a face-unlock demo and a ChatGPT-style chatbot. Learners use all three, then classify which layer of AI each one sits in.

Topics:
- AI vs ML vs DL vs NLP vs GenAI vs Agentic AI: the layered taxonomy
- Rules-based systems vs learned systems: when NOT to use ML
- Supervised, unsupervised, reinforcement and self-supervised learning
- The ML lifecycle: problem framing → data → model → evaluation → deployment → monitoring
- Python for AI refresher: NumPy arrays, Pandas DataFrames, vectorisation
- Industry map: who hires for which layer in India (product, services, GCCs, startups)

Hands-on lab: Run a pre-built house-price predictor, change one feature, and predict how the output will move before you run it.
Break it and fix it: Feed the model data from a different city and watch it fail. This introduces distribution shift on Day 1.
Deliverable: Personal AI taxonomy map plus a one-page 'where AI fits in my domain' note

Concepts: [Agentic AI](concepts.md#agentic-ai), [Vector Databases](concepts.md#vector-databases), [Machine Learning](concepts.md#machine-learning), [Evaluation](concepts.md#evaluation), [LLMOps and MLOps](concepts.md#llmops-and-mlops)

## AI · ML · DL Mastery Module 2: Data First: Wrangling, EDA & Feature Engineering

Duration: 5 hours.
Reverse-engineer first: A finished, beautiful dashboard. Learners reverse-engineer which cleaning steps produced it from the raw CSV.

Topics:
- Loading, profiling and cleaning real datasets (missing values, outliers, duplicates)
- Exploratory Data Analysis with Pandas, Matplotlib and Seaborn
- Descriptive statistics, distributions, correlation vs causation
- Feature engineering: encoding, scaling, binning, date/time and text features
- Train / validation / test splits and data leakage traps
- Telling the data story: from notebook to business insight

Hands-on lab: Clean a deliberately messy placement-records dataset and present three insights to a 'hiring manager'.
Break it and fix it: Leak the target into a feature. Accuracy jumps to 99% and learners have to find out why that is a lie.
Deliverable: Clean dataset, EDA notebook and a three-slide insight story



## AI · ML · DL Mastery Module 3: Classical Machine Learning That Ships

Duration: 5 hours.
Reverse-engineer first: A trained loan-approval model. Learners inspect its decisions and coefficients before learning the algorithm.

Topics:
- Linear and logistic regression: intuition, loss functions and gradient descent
- Decision trees, Random Forest and Gradient Boosting (XGBoost, LightGBM)
- k-NN, SVM and Naive Bayes: when each one wins
- Unsupervised learning: k-Means, DBSCAN, PCA for dimensionality reduction
- Pipelines in scikit-learn: reproducible preprocessing plus model
- Baselines first: why a dumb baseline is your most important model

Hands-on lab: Build a churn predictor three ways (logistic regression, Random Forest, XGBoost) and choose one with evidence.
Break it and fix it: Remove the baseline comparison and see how a 'great' model is actually worse than predicting the majority class.
Deliverable: Model comparison report with a recommendation

Concepts: [Machine Learning](concepts.md#machine-learning)

## AI · ML · DL Mastery Module 4: Evaluation, Tuning & Explainability

Duration: 5 hours.
Reverse-engineer first: Two models with the same accuracy and very different business cost. Learners work out which one to ship.

Topics:
- Confusion matrix, precision, recall, F1, ROC-AUC, PR curves
- Regression metrics: MAE, RMSE, R² and their business meaning
- Cross-validation, hyperparameter tuning (Grid, Random, Optuna)
- Bias–variance trade-off, overfitting and regularisation
- Explainability with SHAP and feature importance
- Responsible AI: fairness checks, bias in data, model cards

Hands-on lab: Tune the churn model with Optuna and produce a SHAP explanation for a single customer decision.
Break it and fix it: Optimise only for accuracy on imbalanced data and watch recall collapse.
Deliverable: Model card covering metrics, limits and fairness notes

Concepts: [Machine Learning](concepts.md#machine-learning), [Evaluation](concepts.md#evaluation)

## AI · ML · DL Mastery Module 5: Deep Learning Foundations with PyTorch

Duration: 5 hours.
Reverse-engineer first: A handwritten-digit recogniser running in the browser. Learners draw digits to fool it, then open the network.

Topics:
- Neurons, layers, activations and the forward pass
- Backpropagation and optimisers (SGD, Adam) with intuition, not just maths
- PyTorch tensors, autograd, Dataset/DataLoader and training loops
- Loss curves: reading under-fitting, over-fitting and divergence
- Regularisation: dropout, batch norm, early stopping, data augmentation
- GPUs, Colab and experiment tracking basics

Hands-on lab: Write a training loop from scratch for a fashion-item classifier and plot learning curves.
Break it and fix it: Set the learning rate 100× too high, watch the loss explode, then diagnose it from the curve.
Deliverable: Trained MLP with documented learning-curve diagnosis

Concepts: [Deep Learning](concepts.md#deep-learning), [Machine Learning](concepts.md#machine-learning)

## AI · ML · DL Mastery Module 6: Computer Vision: CNNs & Transfer Learning

Duration: 5 hours.
Reverse-engineer first: A working plant-disease detector. Learners visualise what each convolution layer 'sees'.

Topics:
- Convolutions, filters, pooling and feature maps
- Classic architectures: LeNet → VGG → ResNet (why skip connections matter)
- Transfer learning and fine-tuning pre-trained models
- Object detection and segmentation overview (YOLO, U-Net)
- Vision Transformers (ViT) and multimodal models (CLIP)
- Edge deployment considerations

Hands-on lab: Fine-tune a ResNet on a 5-class custom image dataset collected by the cohort.
Break it and fix it: Train on images from one phone camera and test on another, so learners see domain shift in vision.
Deliverable: Fine-tuned image classifier with Grad-CAM visual explanations

Concepts: [Transformers](concepts.md#transformers), [Deep Learning](concepts.md#deep-learning), [LLMOps and MLOps](concepts.md#llmops-and-mlops), [Fine-tuning](concepts.md#fine-tuning)

## AI · ML · DL Mastery Module 7: NLP, Embeddings & Transformers

Duration: 5 hours.
Reverse-engineer first: A semantic search box that finds 'cheap laptop' when you type 'budget notebook'. Learners reverse-engineer how it understands meaning.

Topics:
- Text preprocessing, tokenisation (BPE, WordPiece) and spaCy pipelines
- Bag-of-words and TF-IDF compared with dense embeddings (Word2Vec, sentence-transformers)
- RNN/LSTM in brief, and why attention replaced them
- Self-attention, multi-head attention and the Transformer block
- BERT vs GPT: encoder, decoder and encoder–decoder families
- Hugging Face pipelines and fine-tuning a small transformer

Hands-on lab: Build a sentiment classifier twice (TF-IDF + logistic regression, then a fine-tuned DistilBERT) and compare.
Break it and fix it: Test the model on sarcasm and code-mixed Tamil–English (Tanglish) text and catalogue the failures.
Deliverable: Embedding-powered semantic search demo

Concepts: [Token Optimisation](concepts.md#token-optimisation), [Embeddings](concepts.md#embeddings), [Transformers](concepts.md#transformers), [Machine Learning](concepts.md#machine-learning), [Fine-tuning](concepts.md#fine-tuning)

## AI · ML · DL Mastery Module 8: From Model to Product + Capstone

Duration: 5 hours.
Reverse-engineer first: A deployed ML app with a URL. Learners trace a request from browser to model and back.

Topics:
- Serialising models (joblib, ONNX, TorchScript)
- Serving with FastAPI; UI with Streamlit or Gradio
- Docker basics and cloud deployment options
- Intro to MLOps: versioning, monitoring and drift
- Bridge to GenAI: where LLMs and agents take over from classical ML
- Capstone build, panel defence and portfolio packaging

Hands-on lab: Capstone: ship an end-to-end ML product (data → model → API → UI) on a problem from your own domain.
Break it and fix it: The panel injects a bad input live. Your app must handle it gracefully.
Deliverable: Deployed capstone, GitHub repo, README and a 3-minute demo video

Concepts: [Agentic AI](concepts.md#agentic-ai), [Machine Learning](concepts.md#machine-learning), [LLMOps and MLOps](concepts.md#llmops-and-mlops)

## AI · ML · DL Mastery Capstone Projects

- Placement-readiness predictor for engineering colleges
- Crop-disease detector for Tamil Nadu farmers (vision)
- Customer-review intelligence dashboard (NLP)
- Hospital readmission risk model with SHAP explanations

## AI · ML · DL Mastery Certification

One Yoto Certified AI·ML·DL Practitioner: ≥75% across module quizzes plus a working, defended capstone.


<!-- file: agentic-ai-developer-60hr.md -->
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


<!-- file: forward-deployed-engineer-30hr.md -->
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


<!-- file: ai-solutions-architect-40hr.md -->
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


<!-- file: llmops-mlops-engineer-40hr.md -->
# MLOps & LLMOps Engineer (40 hours)

Models don't fail in notebooks. They fail in production. Learn to keep them alive.

> Every company that trains a model needs someone who can version, deploy, monitor and roll it back. Few people can.

## MLOps & LLMOps Engineer Overview

- Course code: YOTO-OPS-40
- Duration: 40 hours
- Format: 8 modules × 5 hours · pipeline-first labs
- Level: Intermediate → Advanced
- Audience: DevOps engineers, data engineers, ML engineers and platform teams
- Prerequisites: Python, Git, basic Docker and ML basics.
- Career roles: MLOps Engineer, LLMOps Engineer, ML Platform Engineer, AI Reliability Engineer
- Tools: Git, DVC, MLflow, Docker, Kubernetes, GitHub Actions, FastAPI, vLLM, Ollama, Prometheus, Grafana, LangSmith, Langfuse
- Trainer: [Srinivasan Ramanujam](profile.md#srinivasan-ramanujam)
- Method: [Reverse-Engineering Method](profile.md#teaching-methodology-reverse-engineering)
- PDF: /pdfs/llmops-mlops-engineer-40hr.pdf

## MLOps & LLMOps Engineer Learning Outcomes

- Version data, models and prompts
- Build CI/CD for ML and LLM apps
- Deploy and scale model serving
- Monitor drift, quality and cost

## MLOps & LLMOps Engineer Module 1: The ML Lifecycle & MLOps Maturity

Duration: 5 hours.
Reverse-engineer first: A broken production model. Reverse-engineer how it got there.

Topics:
- MLOps maturity levels
- Reproducibility
- Experiment tracking with MLflow
- Project templates

Hands-on lab: Track 10 experiments in MLflow.
Break it and fix it: Reproduce a model without a pinned environment.
Deliverable: Reproducible project template

Concepts: [Machine Learning](concepts.md#machine-learning), [LLMOps and MLOps](concepts.md#llmops-and-mlops)

## MLOps & LLMOps Engineer Module 2: Data & Model Versioning

Duration: 5 hours.
Reverse-engineer first: A model registry with three versions in production.

Topics:
- DVC
- Feature stores
- Model registry
- Lineage

Hands-on lab: Version data plus model and roll back.
Break it and fix it: Silent schema change upstream.
Deliverable: Versioned pipeline



## MLOps & LLMOps Engineer Module 3: Packaging & Serving

Duration: 5 hours.
Reverse-engineer first: A containerised model API serving 1,000 requests per second.

Topics:
- Docker
- FastAPI / BentoML
- Batch vs real-time
- GPU serving with vLLM

Hands-on lab: Containerise and serve a model.
Break it and fix it: A memory leak under load.
Deliverable: Serving container



## MLOps & LLMOps Engineer Module 4: CI/CD/CT for ML

Duration: 5 hours.
Reverse-engineer first: A pipeline that retrains on new data automatically.

Topics:
- GitHub Actions
- Testing ML code
- Continuous training
- Approval gates

Hands-on lab: Build an end-to-end CI/CD pipeline.
Break it and fix it: A bad model passes unit tests.
Deliverable: CI/CD pipeline

Concepts: [Machine Learning](concepts.md#machine-learning), [Human-in-the-Loop](concepts.md#human-in-the-loop), [LLMOps and MLOps](concepts.md#llmops-and-mlops)

## MLOps & LLMOps Engineer Module 5: Kubernetes & Scaling

Duration: 5 hours.
Reverse-engineer first: An autoscaling model deployment.

Topics:
- K8s basics
- KServe / Seldon overview
- Autoscaling
- Canary and shadow deploys

Hands-on lab: Canary-deploy model v2.
Break it and fix it: Canary shows worse latency.
Deliverable: K8s manifests

Concepts: [LLMOps and MLOps](concepts.md#llmops-and-mlops)

## MLOps & LLMOps Engineer Module 6: Monitoring, Drift & Observability

Duration: 5 hours.
Reverse-engineer first: A Grafana dashboard catching drift.

Topics:
- Data and concept drift
- Prometheus / Grafana
- Alerting
- Feedback loops

Hands-on lab: Detect and alert on drift.
Break it and fix it: Seasonal drift vs real drift.
Deliverable: Monitoring dashboard

Concepts: [LLMOps and MLOps](concepts.md#llmops-and-mlops)

## MLOps & LLMOps Engineer Module 7: LLMOps: Prompts, RAG & Agents in Production

Duration: 5 hours.
Reverse-engineer first: A LangSmith trace of a costly agent.

Topics:
- Prompt versioning and evals
- RAG index pipelines
- Token cost monitoring and context compression
- Guardrails in production

Hands-on lab: Add an eval gate plus cost dashboard to an LLM app.
Break it and fix it: Prompt change regresses quality.
Deliverable: LLMOps pipeline

Concepts: [Agentic AI](concepts.md#agentic-ai), [RAG](concepts.md#rag), [Token Optimisation](concepts.md#token-optimisation), [Prompt Engineering](concepts.md#prompt-engineering), [Evaluation](concepts.md#evaluation), [Guardrails and Security](concepts.md#guardrails-and-security), [LLMOps and MLOps](concepts.md#llmops-and-mlops), [Client Discovery](concepts.md#client-discovery)

## MLOps & LLMOps Engineer Module 8: Capstone: Production Platform

Duration: 5 hours.
Reverse-engineer first: Reference MLOps platform diagrams.

Topics:
- Platform design
- Runbooks
- Incident response
- Career path

Hands-on lab: Ship an end-to-end ML/LLM platform.
Break it and fix it: Live incident drill.
Deliverable: Platform plus runbook

Concepts: [Machine Learning](concepts.md#machine-learning)

## MLOps & LLMOps Engineer Capstone Projects

- Fraud model with continuous training
- RAG platform with eval-gated releases

## MLOps & LLMOps Engineer Certification

One Yoto Certified MLOps & LLMOps Engineer


<!-- file: ai-product-leadership-20hr.md -->
# AI Product Manager & AI Leadership (20 hours)

Lead AI products and AI transformation without writing code, but with an engineer's judgement.

> AI PMs and AI consultants are among the best-paid AI roles in India, and they need judgement more than code.

## AI Product Manager & AI Leadership Overview

- Course code: YOTO-LEAD-20
- Duration: 20 hours
- Format: 4 modules × 5 hours · case-based · no coding required
- Level: All levels (business and tech leaders)
- Audience: Product managers, CXOs, founders, L&D heads, consultants and directors
- Prerequisites: None. Curiosity and a real business problem.
- Career roles: AI Product Manager, AI Consultant, AI Transformation Lead, Chief AI Officer (track)
- Tools: ChatGPT / Claude / Gemini, No-code agent builders, n8n, Lovable / Bolt, Miro
- Trainer: [Srinivasan Ramanujam](profile.md#srinivasan-ramanujam)
- Method: [Reverse-Engineering Method](profile.md#teaching-methodology-reverse-engineering)
- PDF: /pdfs/ai-product-leadership-20hr.pdf

## AI Product Manager & AI Leadership Learning Outcomes

- Identify and prioritise AI use cases by ROI
- Write AI PRDs with eval criteria
- Manage AI risk, ethics and change
- Build an AI roadmap for your organisation

## AI Product Manager & AI Leadership Module 1: AI Literacy for Leaders

Duration: 5 hours.
Reverse-engineer first: Live boardroom demo: an AI agent doing a day of work.

Topics:
- What AI can and cannot do
- GenAI vs agents
- Myths and realities
- Industry case studies

Hands-on lab: Map AI opportunities in your function.
Break it and fix it: Spot the hallucination in a confident AI report.
Deliverable: Opportunity map

Concepts: [Agentic AI](concepts.md#agentic-ai)

## AI Product Manager & AI Leadership Module 2: AI Product Management

Duration: 5 hours.
Reverse-engineer first: A successful AI product's PRD, reverse-engineered.

Topics:
- AI PRDs and success metrics
- Evals as acceptance criteria
- Build vs buy
- Pricing AI products

Hands-on lab: Write a PRD for an AI feature.
Break it and fix it: Engineering says 85% accuracy. Is that enough?
Deliverable: AI PRD

Concepts: [Evaluation](concepts.md#evaluation)

## AI Product Manager & AI Leadership Module 3: AI Strategy, Risk & Governance

Duration: 5 hours.
Reverse-engineer first: A failed enterprise AI rollout.

Topics:
- AI strategy frameworks
- Responsible AI
- DPDP and regulation
- Change management

Hands-on lab: Build an AI risk register.
Break it and fix it: An employee leaks data into a public chatbot.
Deliverable: Governance policy draft



## AI Product Manager & AI Leadership Module 4: Your 90-Day AI Transformation Plan

Duration: 5 hours.
Reverse-engineer first: A real 90-day AI rollout plan.

Topics:
- Pilot selection
- Team and skills plan
- Vendor and partner selection
- Measuring ROI

Hands-on lab: Prototype one AI workflow with no-code tools.
Break it and fix it: Budget is cut by 50%.
Deliverable: 90-day roadmap



## AI Product Manager & AI Leadership Capstone Projects

- Department-level AI transformation roadmap

## AI Product Manager & AI Leadership Certification

One Yoto Certified AI Product & Transformation Leader


<!-- file: ai-trainer-faculty-fdp-30hr.md -->
# AI Train-the-Trainer & Faculty Development (FDP) (30 hours)

Teach AI the way industry builds it, with the reverse-engineering method.

> 1,000+ educators have already learned this method. Your students deserve teachers who build.

## AI Train-the-Trainer & Faculty Development (FDP) Overview

- Course code: YOTO-FDP-30
- Duration: 30 hours
- Format: 6 modules × 5 hours · FDP / corporate L&D · AICTE-style FDP friendly
- Level: Educators & trainers
- Audience: Engineering faculty, corporate trainers, L&D teams and PhD scholars
- Prerequisites: Teaching experience; basic Python preferred.
- Career roles: AI Trainer, AI Faculty, Corporate L&D AI Lead, AI Curriculum Designer
- Tools: Google Colab, LangChain, LangGraph, Gradio, GitHub Classroom, Claude / ChatGPT for teaching
- Trainer: [Srinivasan Ramanujam](profile.md#srinivasan-ramanujam)
- Method: [Reverse-Engineering Method](profile.md#teaching-methodology-reverse-engineering)
- PDF: /pdfs/ai-trainer-faculty-fdp-30hr.pdf

## AI Train-the-Trainer & Faculty Development (FDP) Learning Outcomes

- Teach AI/ML/GenAI/Agentic AI hands-on
- Design reverse-engineering lesson plans
- Build labs, rubrics and capstones
- Align curriculum with industry hiring

## AI Train-the-Trainer & Faculty Development (FDP) Module 1: The Reverse-Engineering Pedagogy

Duration: 5 hours.
Reverse-engineer first: A live demo class taught build-first.

Topics:
- Build → Break Down → Rebuild → Extend & Break
- Bloom's taxonomy climbed in reverse
- Misconception-driven teaching
- The Yoto Loop

Hands-on lab: Convert one theory lecture into a build-first lesson.
Break it and fix it: Teach a topic with zero slides.
Deliverable: Lesson plan



## AI Train-the-Trainer & Faculty Development (FDP) Module 2: Teaching ML & DL Hands-On

Duration: 5 hours.
Reverse-engineer first: A ready-to-teach Colab lab pack.

Topics:
- Lab design
- Dataset selection
- Scaffolded notebooks
- Common student errors

Hands-on lab: Build a 2-hour ML lab.
Break it and fix it: Students' code fails in 10 ways. Prepare the diagnostic guide.
Deliverable: Lab pack

Concepts: [Machine Learning](concepts.md#machine-learning)

## AI Train-the-Trainer & Faculty Development (FDP) Module 3: Teaching GenAI, RAG & Agents

Duration: 5 hours.
Reverse-engineer first: A classroom RAG chatbot over the syllabus.

Topics:
- Prompt engineering labs
- RAG in 90 minutes
- LangGraph agents for beginners
- Safe use of AI in classrooms

Hands-on lab: Build a course-assistant agent.
Break it and fix it: Students use AI to cheat. Redesign the assessment.
Deliverable: GenAI lab module

Concepts: [Agentic AI](concepts.md#agentic-ai), [LangGraph](concepts.md#langgraph), [RAG](concepts.md#rag), [Prompt Engineering](concepts.md#prompt-engineering)

## AI Train-the-Trainer & Faculty Development (FDP) Module 4: Assessment, Capstones & Rubrics

Duration: 5 hours.
Reverse-engineer first: Industry-panel capstone rubrics.

Topics:
- Capstone design
- Weighted rubrics
- Viva and panel defence
- AI-resistant assessment

Hands-on lab: Design a capstone plus rubric.
Break it and fix it: Two teams submit identical projects.
Deliverable: Assessment kit



## AI Train-the-Trainer & Faculty Development (FDP) Module 5: Industry Alignment & Placement

Duration: 5 hours.
Reverse-engineer first: Hiring data for AI roles in South India.

Topics:
- Role-to-skill mapping
- Portfolio-driven placement
- Industry MoUs
- Internships

Hands-on lab: Map your syllabus to three AI job roles.
Break it and fix it: A recruiter rejects a 9-CGPA student.
Deliverable: Industry alignment map



## AI Train-the-Trainer & Faculty Development (FDP) Module 6: Delivery Mastery & Micro-Teaching

Duration: 5 hours.
Reverse-engineer first: Recorded sessions of a master trainer.

Topics:
- Storytelling for technical concepts
- Live coding without fear
- Managing mixed-level cohorts
- Bilingual (Tamil–English) explanation techniques

Hands-on lab: Deliver a 15-minute micro-teaching session.
Break it and fix it: The demo crashes live. Recover.
Deliverable: Recorded micro-teach plus feedback



## AI Train-the-Trainer & Faculty Development (FDP) Capstone Projects

- Full 5-day AI workshop plan for your institution

## AI Train-the-Trainer & Faculty Development (FDP) Certification

One Yoto Certified AI Trainer (Reverse-Engineering Method)


<!-- file: ai-employee-intensive-16hr.md -->
# AI Employee Intensive (GenAI for Professionals) (16 hours)

Build your own AI team. No code. Real work done by Monday.

> You don't need to code to have an AI team. You need to know how to brief one.

## AI Employee Intensive (GenAI for Professionals) Overview

- Course code: YOTO-AIEMP-16
- Duration: 16 hours
- Format: 2 days × 8 hours or 4 evenings × 4 hours
- Level: Beginner
- Audience: Entrepreneurs, consultants, freelancers, managers and job-seekers from any background
- Prerequisites: None.
- Career roles: AI-Augmented Professional, AI Automation Specialist, AI Operations Associate
- Tools: ChatGPT, Claude, Gemini, Perplexity, NotebookLM, n8n, Zapier, Lovable, Canva AI
- Trainer: [Srinivasan Ramanujam](profile.md#srinivasan-ramanujam)
- Method: [Reverse-Engineering Method](profile.md#teaching-methodology-reverse-engineering)
- PDF: /pdfs/ai-employee-intensive-16hr.pdf

## AI Employee Intensive (GenAI for Professionals) Learning Outcomes

- Use ChatGPT, Claude and Gemini like a pro
- Build no-code agents and automations
- Create content, research and reports 5× faster
- Automate one real workflow end to end

## AI Employee Intensive (GenAI for Professionals) Module 1: Prompting Like a Manager

Duration: 4 hours.
Reverse-engineer first: A perfect AI-written proposal. Reverse-engineer the brief.

Topics:
- Role, context, task, format
- Personalisation to reduce hallucination
- Research with citations
- Custom GPTs / Projects / Gems

Hands-on lab: Build your personal AI assistant.
Break it and fix it: Ask for facts it doesn't know.
Deliverable: Personal prompt library

Concepts: [Prompt Engineering](concepts.md#prompt-engineering), [Transformers](concepts.md#transformers), [Hallucination](concepts.md#hallucination)

## AI Employee Intensive (GenAI for Professionals) Module 2: Your AI Content & Research Team

Duration: 4 hours.
Reverse-engineer first: A week of LinkedIn content made in 30 minutes.

Topics:
- Content workflows
- Image and video AI
- NotebookLM research
- Brand voice

Hands-on lab: Create a week of content.
Break it and fix it: Generic AI voice. Fix it.
Deliverable: Content calendar



## AI Employee Intensive (GenAI for Professionals) Module 3: No-Code Agents & Automation

Duration: 4 hours.
Reverse-engineer first: An n8n workflow that answers leads automatically.

Topics:
- n8n / Zapier basics
- AI agents without code
- Email, sheets and CRM automation
- Human approval steps

Hands-on lab: Automate a lead-response workflow.
Break it and fix it: Automation emails the wrong person. Add guardrails.
Deliverable: Live automation

Concepts: [Agentic AI](concepts.md#agentic-ai), [Human-in-the-Loop](concepts.md#human-in-the-loop), [Workflow Automation (n8n)](concepts.md#workflow-automation-n8n)

## AI Employee Intensive (GenAI for Professionals) Module 4: Build & Launch an AI-Powered Micro-Product

Duration: 4 hours.
Reverse-engineer first: An app built with Lovable in one hour.

Topics:
- AI app builders
- Landing pages
- Monetisation
- Next steps to Agentic AI

Hands-on lab: Launch a micro-product.
Break it and fix it: First user feedback is brutal.
Deliverable: Launched micro-product

Concepts: [Agentic AI](concepts.md#agentic-ai)

## AI Employee Intensive (GenAI for Professionals) Capstone Projects

- Your AI team doing one real business process

## AI Employee Intensive (GenAI for Professionals) Certification

One Yoto AI Employee Intensive Certificate


<!-- file: concepts.md -->
# AI Concepts Glossary

## Agentic AI

AI systems that pursue goals by planning, calling tools, observing results and deciding the next step, from single ReAct agents to multi-agent teams.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md), [AI Product Manager & AI Leadership](ai-product-leadership-20hr.md), [AI Train-the-Trainer & Faculty Development (FDP)](ai-trainer-faculty-fdp-30hr.md), [AI Employee Intensive (GenAI for Professionals)](ai-employee-intensive-16hr.md)

## LangGraph

Framework for stateful, graph-based agent workflows: StateGraph, nodes, edges, conditional routing, checkpoints, human-in-the-loop interrupts.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [AI Train-the-Trainer & Faculty Development (FDP)](ai-trainer-faculty-fdp-30hr.md)

## LangChain

Composable building blocks for LLM apps: models, prompts, output parsers, retrievers, runnables (LCEL).

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md)

## RAG

Retrieval-Augmented Generation: retrieve relevant evidence at answer time, give it to the model, and generate a grounded, cited answer.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md), [AI Train-the-Trainer & Faculty Development (FDP)](ai-trainer-faculty-fdp-30hr.md)

## Knowledge Graphs and Graphify

Graphify turns code and docs into a queryable knowledge graph, so agents retrieve a scoped subgraph instead of reading whole files, which cuts context tokens.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md)

## Token Optimisation

Reducing prompt tokens with scoped retrieval, graph context, caching, routing and budgets: lower cost and latency with the same quality.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md)

## CrewAI

Role-based multi-agent framework: agents with roles and goals, tasks, crews and flows.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md)

## OpenAI Agents SDK

First-party agent framework with agents, handoffs, guardrails and tracing.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md)

## MCP

Model Context Protocol: a standard way to expose tools, resources and prompts to AI clients like Claude Code.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md)

## A2A

Agent-to-Agent protocol for interoperable agents (agent cards, tasks, messages).

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md)

## Prompt Engineering

Zero/few-shot, role prompting, Chain-of-Thought, ReAct, self-reflection, structured output and defensive prompting.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md), [AI Train-the-Trainer & Faculty Development (FDP)](ai-trainer-faculty-fdp-30hr.md), [AI Employee Intensive (GenAI for Professionals)](ai-employee-intensive-16hr.md)

## Embeddings

Dense vector representations of meaning used for semantic search, clustering and retrieval.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md)

## Vector Databases

Stores for embeddings with similarity search: ChromaDB, FAISS, pgvector, Azure AI Search.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md)

## Transformers

The attention-based architecture behind modern LLMs: self-attention, multi-head attention, encoder/decoder families.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [AI Employee Intensive (GenAI for Professionals)](ai-employee-intensive-16hr.md)

## Deep Learning

Neural networks trained with backpropagation, built in PyTorch: MLPs, CNNs, transformers.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md)

## Machine Learning

Learning patterns from data: supervised and unsupervised algorithms, evaluation, tuning.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md), [AI Train-the-Trainer & Faculty Development (FDP)](ai-trainer-faculty-fdp-30hr.md)

## Evaluation

Measuring model and agent quality: metrics, golden datasets, LLM-as-judge, regression suites.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md), [AI Product Manager & AI Leadership](ai-product-leadership-20hr.md)

## Guardrails and Security

Input/output validation, PII redaction, prompt-injection defence, OWASP LLM Top 10.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md)

## Human-in-the-Loop

Pausing agents for human review and approval; the maker-checker control for regulated workflows.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md), [AI Employee Intensive (GenAI for Professionals)](ai-employee-intensive-16hr.md)

## LLMOps and MLOps

Versioning, CI/CD, serving, monitoring and cost control for ML and LLM systems in production.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md)

## Azure AI Search

Enterprise search with indexes, semantic ranker and security trimming, often used for enterprise RAG.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md)

## Fine-tuning

Adapting pre-trained models to tasks or styles; compare with RAG and prompting.

Taught in: [AI · ML · DL Mastery](ai-ml-dl-mastery-40hr.md), [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md)

## Hallucination

Confident but unsupported model output; mitigated with grounding, retrieval, evals and system design.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Employee Intensive (GenAI for Professionals)](ai-employee-intensive-16hr.md)

## Workflow Automation (n8n)

Connecting AI to business systems with workflow tools such as n8n and Zapier.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [AI Employee Intensive (GenAI for Professionals)](ai-employee-intensive-16hr.md)

## AI Pair Programming (Claude Code)

AI-assisted software development with Claude Code, Cursor and Copilot.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md)

## Client Discovery

Understanding the real problem, stakeholders and success metrics before building.

Taught in: [Agentic AI Developer Program](agentic-ai-developer-60hr.md), [Forward Deployed Engineer (FDE)](forward-deployed-engineer-30hr.md), [AI Solutions & Agent Architect](ai-solutions-architect-40hr.md), [MLOps & LLMOps Engineer](llmops-mlops-engineer-40hr.md)


<!-- file: profile.md -->
# Srinivasan Ramanujam

Founder, One Yoto · GenAI & Agentic AI Consultant · Corporate & Academic Trainer. Don't learn AI. Reverse-engineer it.

Srinivasan Ramanujam is a software engineer turned AI product builder and educator. With 25 years in software engineering, including leadership roles at IBM, Truven Health Analytics (IBM Watson Health), Thomson Reuters, Infosys, Accenture and TCS, and 8 years dedicated to AI training and product development, he founded One Yoto to design and ship production-grade Agentic AI systems while training the people who build and run them. His programmes take learners from GenAI foundations to deployed multi-agent applications, and have reached engineering students, PhD scholars, faculty members and enterprise leadership teams.

## Trainer Achievements and Stats

- 25+ Years in Software Engineering
- 95,000+ Professionals & Students Trained
- 5,000+ Hexaware Staff Trained
- 1,000+ Educators & Faculty Trained
- 5 Published Books (Tamil)
- 8 Years in AI Training & Products

## Organisations and Clients Trained

- HP
- Hexaware
- AstraZeneca
- John Deere
- Amdocs
- Timken
- People Inc.
- Fichtner Consulting
- GLA University
- SRM Institute of Science & Technology
- Annai Mira College of Engineering & Technology
- St. Joseph's College of Engineering

Including 5,000+ Hexaware employees, HP ActivateAI events in Chennai, Jaipur and Kochi, and universities including SRM, GLA, AMCET and St. Joseph's.

Campus engagements:
- SRM — Smart Ration Dispenser Hackathon 2026
- Annai Mira College of Engineering & Technology — 300+ student industry-roadmap seminar

## Career Journey and Experience

- 2021 – Present: Founder, One Yoto — An Agentic AI Product Development Company. Agentic AI products, LLM pipelines, RAG systems and enterprise AI training
- 2017 – 2021: Founder, Career Mudhra. Ed-tech and career-development platform; placement-readiness training for thousands of learners across Tamil Nadu
- 2017: Deputy Manager, IBM. Healthcare analytics data systems
- 2013 – 2016: Assistant Manager – SAS, Truven Health Analytics (IBM Watson Health). Above & Beyond Award
- 2010 – 2012: Lead – SAS, Thomson Reuters. Clinical and enterprise data systems
- 2009 – 2010: Technology Lead, Infosys. Managed the Healthcare & Insurance technology team
- 2008 – 2009: Lead – SAS, Accenture. Managed the Clinical SAS team
- 2006 – 2007: Clinical Statistical Analyst, Tata Consultancy Services. Clinical trial datasets, SAS macros and validation

## Teaching Methodology: Reverse Engineering

Every session follows Build → Break Down → Rebuild → Break It → Explain (the Yoto Loop: Learn · Build · Break · Fix · Explain).

- Build: Start with a working AI system in your hands within the first 20 minutes. No slides first.
- Break Down: Reverse-engineer that exact artifact, from output back to mechanism. Theory arrives when you have something to hang it on.
- Rebuild: Reconstruct it from a blank file with a twist (new data, new feature) so you transfer the skill instead of copy-pasting.
- Break It: Deliberately break it: leaked labels, exploding learning rates, starved retrieval, prompt injection. Then diagnose it.
- Explain: Teach the trade-off back. If you can't explain what you built, you don't understand it yet.

The Yoto Test: Can I explain it, build it, debug it, evaluate it, and say when NOT to use it?

## Areas of Expertise

Generative AI, Agentic AI, RAG Architecture, LangChain, LangGraph, CrewAI, OpenAI Agents SDK, Model Context Protocol (MCP), Claude Code, n8n Automation, Azure AI Foundry, Azure AI Search, Prompt Engineering, Vector Databases, AI Product Development, Curriculum Design

## Consulting Services by One Yoto

- Agentic AI Readiness Diagnostic: A 60-minute diagnostic for your leadership and engineering leads that shows concrete skill and architecture gaps.
- Agentic AI Product Development: Multi-agent systems, RAG copilots and workflow automation, from discovery to deployed product, built by One Yoto.
- Corporate AI Academy: Custom 1-day to 60-hour programs for your stack (Azure, AWS, open models), with your data in the labs.
- Faculty Development & Campus AI: FDPs, student bootcamps and industry-aligned curricula for engineering colleges and universities.
- CXO & Board AI Briefings: Boardroom-calibrated AI demos and 90-day transformation roadmaps for directors and founders.
- Token & Cost Optimisation: Cut LLM bills with graph-scoped context (Graphify), caching and model routing, measured before and after.

## Published Books

- The Power of Teaching
- The Power of Counseling
- Where is my Customer?
- Ungal Kathai Enna?
- Panam Ungal Pirappurimai

## Contact and Booking

- WhatsApp: +91 73388 30170 (https://wa.me/917338830170) for batch dates, fees, corporate and college enquiries
- Email: srinivasan@oneyoto.in
- LinkedIn: https://www.linkedin.com/in/writersrinivasan
- Website: https://www.oneyoto.in
- Based in Chennai, Tamil Nadu, India. Delivers in English and Tamil, on-site across India and online worldwide.
- Free 30-minute AI Career Clarity Call for individuals; free 60-minute Agentic AI Readiness Diagnostic for companies.


<!-- file: careers.md -->
# Top AI Jobs in India 2026-2027

Which AI job position is at the top, and how to get there.

## AI Job Market Signals

- 300%+: growth in Indian job posts asking for LangChain, CrewAI or AI-agent skills (Jan 2025 → Mar 2026)
- 50,000+: specialised Agentic AI professionals India is projected to need by 2027 (NASSCOM)
- ~32%: reported growth in AI hiring in 2026 while traditional IT hiring slowed
- ₹4–45 LPA: indicative AI/ML salary spread in India, from fresher to senior specialist

Salary figures are indicative ranges from 2026 Indian job-market reports.

## AI Role #1: Agentic AI Engineer

🔥 #1 in demand. Pay: ₹12–40 LPA (indicative).
Every enterprise is moving from chatbots to agents. Agent skills (LangGraph, CrewAI, MCP) are the fastest-growing requirement in Indian AI job posts.

Key skills: LangGraph, RAG, MCP, Evals, Python
Recommended course path: [Agentic AI Developer Program (60h)](agentic-ai-developer-60hr.md) then [AI · ML · DL Mastery (40h)](ai-ml-dl-mastery-40hr.md)

## AI Role #2: Forward Deployed Engineer

🚀 Fastest-rising role. Pay: Premium over AI Engineer (indicative).
AI labs and enterprises need engineers who can sit with clients and ship. Rare mix: code plus discovery plus communication.

Key skills: Discovery, Prototyping, Integration, Storytelling
Recommended course path: [Forward Deployed Engineer (FDE) (30h)](forward-deployed-engineer-30hr.md) then [Agentic AI Developer Program (60h)](agentic-ai-developer-60hr.md)

## AI Role #3: AI Solutions / Agent Architect

💎 Highest ceiling. Pay: ₹30–60+ LPA (indicative).
Companies have demos but no architecture. Architects who design secure, cost-aware agent systems lead AI platforms.

Key skills: Reference architectures, Security, Cost, Governance
Recommended course path: [AI Solutions & Agent Architect (40h)](ai-solutions-architect-40hr.md) then [Agentic AI Developer Program (60h)](agentic-ai-developer-60hr.md)

## AI Role #4: AI Consultant

💼 ~₹27L avg (upGrad). Pay: ~₹27 LPA average (indicative).
Business leaders need trusted guides to pick use cases, vendors and roadmaps.

Key skills: Use-case ROI, Strategy, Change management
Recommended course path: [AI Product Manager & AI Leadership (20h)](ai-product-leadership-20hr.md) then [Forward Deployed Engineer (FDE) (30h)](forward-deployed-engineer-30hr.md)

## AI Role #5: AI Product Manager

📈 ~₹25L avg (upGrad). Pay: ~₹25 LPA average (indicative).
AI products need PMs who write evals as acceptance criteria and understand model trade-offs.

Key skills: AI PRDs, Evals, Pricing, Roadmaps
Recommended course path: [AI Product Manager & AI Leadership (20h)](ai-product-leadership-20hr.md)

## AI Role #6: MLOps / LLMOps Engineer

⚙️ Production backbone. Pay: ₹10–35 LPA (indicative).
Every model in production needs versioning, monitoring, cost control and rollback.

Key skills: MLflow, Docker/K8s, CI/CD, Observability
Recommended course path: [MLOps & LLMOps Engineer (40h)](llmops-mlops-engineer-40hr.md)

## AI Role #7: ML Engineer / Data Scientist

🧠 The foundation. Pay: ₹6–30 LPA (indicative).
Classical ML and DL still power most production AI, and they are the gateway into every other AI role.

Key skills: scikit-learn, PyTorch, Statistics, Deployment
Recommended course path: [AI · ML · DL Mastery (40h)](ai-ml-dl-mastery-40hr.md)

## AI Role #8: AI Trainer / AI Faculty

🎓 Multiplier role. Pay: Varies by institution and engagement.
India needs lakhs of AI-skilled people, and trainers who build are the bottleneck.

Key skills: Reverse-engineering pedagogy, Labs, Rubrics
Recommended course path: [AI Train-the-Trainer & Faculty Development (FDP) (30h)](ai-trainer-faculty-fdp-30hr.md)

## AI Role #9: AI-Augmented Professional

⚡ Any background. Pay: Productivity premium in any role.
Non-coders who can brief an AI team out-perform peers in every function.

Key skills: Prompting, No-code agents, Automation
Recommended course path: [AI Employee Intensive (GenAI for Professionals) (16h)](ai-employee-intensive-16hr.md)


<!-- file: oneyoto-site.md -->
# One Yoto Website (www.oneyoto.in)

## One Yoto About One Yoto

- About Yoto - Empowering Innovation Through AI
- Learn about Yoto's mission to empower innovation through AI, our founder's vision, and our commitment to excellence (Shokunin) in software development.
- pride.
- We build clean software and train next-generation talent. Rooted in craftsmanship, designed for humans.
- Start Building
- Contact Sales
- The Platform for Modern AI
- Shokunin (職人)
- Harmonious Intelligence
- We believe AI should help you work, not create more work. We build systems that fit naturally into your team's existing workflow, keeping complexity low and productivity high.
- Advanced AI & Tech Training
- We bring world-class tech education straight to rural classrooms. Excellence isn't geo-restricted.
- Our Mission: Empower
- Elite Technical Craftsmanship
- We teach students how to build high-scale production systems. No hand-waving, just solid code.
- Our Core: Shokunin Mindset
- Bridging the Opportunity Divide
- We prepare rural talent for the global stage, transforming lives and local economies.
- Our Impact: Local-to-Global
- Opening Global Doors
- Opportunity is unevenly distributed, but intelligence is everywhere. We bridge that gap.
- Our Impact: Talent
- The Visionary
- The Mission
- Empowering rural engineering students with elite technical training and modern AI skills.
- The Impact
- Uplifting rural communities by bridging the digital gap and creating pathways to global tech careers.
- The Strategy
- Pairing mentorship from industry veterans with hands-on, high-scale software development.
- The Ecosystem
- Building a localized network of developers dedicated to the Shokunin mindset of tech excellence.
- Legacy of Trust
- Students
- Educators
- Intelligent Solutions.
- AI Products
- End-to-end intelligent applications.
- Agentic Systems
- Autonomous agents that learn and adapt.
- Digital Shift
- Modernizing legacy workflows.
- Workforce
- Skill-building for the future.

## One Yoto Digital Growth Services

- Digital Growth & Solutions | Yoto
- Yoto creates high-conversion digital experiences and data-informed growth systems for modern brands.
- Digital Growth & Solutions
- Digital product positioning, conversion-focused experiences, analytics, and growth systems.
- modern brands.
- Good design meets smart engineering. We build high-conversion landing pages and custom integrations that make your product stand out. Less guesswork, more results.
- Precision Targeting
- Identify and reach your ideal users using clear behavioral data, rather than generic assumptions.
- Performance Analytics
- Real-time dashboards that show exactly where your growth is coming from.
- Global Reach
- Positioning and localizing your brand to scale seamlessly across different markets.
- Ready to grow?

## One Yoto Site Footer

- Menu
- Home
- About
- Founder
- Services
- Connect
- LinkedIn
- Email
- Phone
- © 2026 Yoto Inc. All Rights Reserved.
- Made with ❤️ by Seraph

## One Yoto Founder Page

- Srinivasan Ramanujam - Founder of Yoto
- Redefining the intersection of human creativity and artificial intelligence. Meet the architect behind Yoto.
- Redefining the intersection of human creativity and artificial intelligence. Founder, Visionary, Shokunin.
- The Genesis
- 25 years
- 8 years
- Having trained over 95,000 professionals and students and 1,000 educators through the Ramanujam AI Lab, he is fiercely dedicated to bridging the gap between emerging LLM technologies and practical, high-impact enterprise systems.
- The Philosophy
- Shokunin (職人)
- 25+
- Years Engineering
- Years AI Innovation
- 95k+
- Professionals & Students Trained
- Professional Journey
- Founder
- Agentic AI Innovation, LLM Training & Expert AI Services.
- Educational architecture.
- Deputy Manager
- Healthcare analytics data systems.
- Technology Lead & SAS Lead
- Clinical statistical analysis & Enterprise software development.
- Guiding Principles
- The core values that define our culture and our code.
- Cognitive First
- We design for the mind, maximizing flow state and minimizing load.
- Ethical Alignment
- Technology must serve humanity's best interests, transparently.
- Deep Simplicity
- Complexity should be managed by the system, not the user.
- True North
- We prioritize long-term value over short-term trends.
- Continuous Awe
- Software should surprise and delight, every single day.
- Human Centric
- Interfaces that feel natural, organic, and alive.
- understand you.
- — Srinivasan Ramanujam
- Ready to shape the future?

## One Yoto Home Page

- With Applied AI.
- Yoto helps ambitious teams turn complex ideas into dependable AI products—while giving the next generation of engineers the craft to build them.
- Start a Project
- Explore What We Do
- Our Philosophy
- The Shokunin Mindset.
- Shokunin
- Our mission is to bring this artisan mindset directly to talented students in rural communities. We train rural developers to think like master craftsmen—teaching them not just to write code, but to engineer high-performance, robust, and intuitive AI systems that bridge the opportunity gap.
- SaaS Engineering
- Built for Scale.
- We build clean, high-performance SaaS platforms with custom AI built-in. No over-engineering. No endless sync meetings. Just robust software designed to scale without breaking.
- About Yoto
- Our Approach
- Business & Support
- Driven by people.
- Reach out to us.
- Yoto | Empowering Rural Tech Talent & AI Craftsmanship
- Bridging the tech divide through elite software craftsmanship (Shokunin) and next-generation AI training for rural college students.
- What is Yoto's core mission?
- Yoto builds robust software and trains smart developers, bringing world-class AI and technology training to rural engineering students while helping modern teams design and scale custom AI integrations.
- What services does Yoto provide?
- Yoto provides AI SaaS product engineering, digital growth solutions, internship programs, software training, AI bootcamps, architecture labs, and CTO-level coaching.
- Who leads Yoto?
- Yoto is founded by Srinivasan Ramanujam, a software engineering and AI leader who guides the organisation’s architecture and student mentorship.
- Talent Incubation
- Apply for the Yoto Internship
- We turn curious developers into production-ready engineers. While we have a soft spot for rural talent, anyone obsessed with clean code and AI is welcome. No corporate training programs, just shipping real code.
- Common Queries

## One Yoto Internship Program

- AI & Software Engineering Internship | Yoto
- Join Yoto’s hands-on internship to ship real software, learn AI engineering, and receive expert mentorship.
- Yoto Internship Program
- Hands-on software engineering and AI internship with production projects and expert mentorship.
- professional excellence.
- Skip the tutorials. Start shipping real code on live production systems with 1-on-1 mentorship from industry veterans. Open to all curious minds.
- Real Enterprise Projects
- No dummy exercises. You will build and scale feature sets used by actual users in production.
- Intense Dev Mentorship
- Pair-program with experienced architects who actually have time to guide your code quality.
- Shokunin Innovation Lab
- Experiment with the latest AI models, build prototypes, and demo your projects directly to the team.
- Launch your career.

## One Yoto AI SaaS Product Engineering

- AI SaaS Product Engineering | Yoto
- Yoto designs and builds reliable AI SaaS products, from intelligent MVPs to secure production platforms.
- AI SaaS Product Engineering
- Custom AI product engineering, LLM integration, RAG systems, and production software delivery.
- Engineering.
- From intelligent MVPs to production-grade platforms. We write clean, tested code in React, Go, Python, and iOS to bring your AI ideas to life.
- Custom LLM Integration
- Embedding smart cognitive agents and optimized inference flows directly into your product stack.
- Production RAG & Analytics
- Reliable search and real-time dashboards to query your enterprise data securely.
- AES-256 Security & Consent
- Secure pipelines with AES-256 encryption at rest, complete with explicit user consent flows.
- Let's build something great.

## One Yoto Services

- AI SaaS Product Engineering
- From intelligent MVPs to production-ready platforms. We write clean, tested code in React, Python, Go, and iOS to bring your AI systems to life.
- Digital Growth & Solutions
- Modernize your workflows without tearing everything down. We connect custom AI to your existing stack and build secure conversion flows.
- Internship Program
- Skip the theoretical tutorials. Get straight to shipping real code on live production databases with 1-on-1 expert mentorship.
- Software Training & Upskilling
- Bootcamps, workshops, and CTO-level architectural coaching to level up your engineering team—without the boring lectures.
- Services - Yoto
- Expertise tailored for impact. We combine engineering precision with creative strategy to build intelligent future.
- impact.
- We build custom AI integrations and upskill developers with the Shokunin mindset. Clean code, real systems, and zero corporate fluff.

## One Yoto Training and Upskilling

- AI Software Training & Upskilling | Yoto
- Yoto delivers practical AI bootcamps, engineering workshops, and architecture coaching for software teams.
- Yoto AI Software Training & Upskilling
- Practical AI bootcamps, workshops, and software architecture coaching for engineering teams.
- Upskilling.
- Level up your dev team. We provide intensive AI bootcamps, hands-on architecture labs, and CTO-level leadership coaching that actually sticks.
- Cohort AI & LMS Platforms
- Structured cohort programs built around your team's specific stack, not generic pre-recorded videos.
- Hands-on Workshops
- No passive watching. Teams write code to deploy custom LLMs and configure secure agentic workflows.
- CTO-Level Mentorship
- CTO-level architectural guidance to help your tech leaders navigate major AI and industry shifts.
- Ignite your engineering career.


<!-- file: faq.md -->
# Frequently Asked Questions

## FAQ: Delivery Modes
Programs run as corporate batches (on-site or virtual), campus FDPs and student bootcamps, open weekend cohorts and 1:1 mentoring. Language: English, with Tamil support where useful.

## FAQ: Fees and Enrollment
Fees depend on format, batch size and customisation. WhatsApp +91 73388 30170 or email srinivasan@oneyoto.in for batch dates and a proposal. Individuals can start with the free AI Career Clarity Call.

## FAQ: Certificates
Every program ends with a defended capstone and a One Yoto certificate. Certification needs a working capstone, not just attendance.

## FAQ: Which Course Should I Take First
Students and freshers: AI · ML · DL Mastery (40h), then the Agentic AI Developer Program (60h). Developers: Agentic AI Developer (60h), then Forward Deployed Engineer (30h). Leaders: AI Product Manager & AI Leadership (20h). Faculty: AI Train-the-Trainer FDP (30h). Take the AI Career Compass quiz on the site for a personalised path.

## FAQ: Why Reverse Engineering Works
Learners meet a working system first, so theory has something to attach to. Deliberate breaking corrects misconceptions on screen, and this is the method used with 95,000+ professionals and students.

## FAQ: Corporate Customisation
Corporate programs swap in your stack (Azure, AWS, GCP, open models), your data in the labs and your compliance controls (maker–checker HITL, RBAC, audit).
