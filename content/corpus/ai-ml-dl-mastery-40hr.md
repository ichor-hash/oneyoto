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
