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
