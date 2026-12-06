# Learning map

This is a practical AI engineering course assembled from the themes in the DeepLearning.AI catalog and the existing learning tracks. It is designed around doing: short original lessons, retrieval practice, and one capstone workflow. DeepLearning.AI courses are optional references for deeper study, not prerequisites or a checklist to finish.

Read [`learning-design-and-sources.md`](learning-design-and-sources.md) for the course-site review, the learning principles behind the infographic format, and the technical source policy.

The platform’s **Bridge** section connects each guided topic to software-engineering and distributed-systems patterns—APIs, dataflow, retrieval indexes, workflow orchestration, retries, state, tracing, security, and feedback loops. Each comparison includes a boundary explaining where the analogy stops. The same connection appears inside its study session so it can be applied immediately.

## The guided sequence

Each dashboard session takes about 5–12 minutes and contains original teaching notes, a worked example, a short application prompt, an extra guided practice, a takeaway, and a recall question. It also offers one optional, curated video or technical blog for a deeper study pass. Add your own reflection in the lesson; it saves on this device and is included when you export progress. Mark a session complete when you can explain the idea and apply it. The next session appears automatically; the full topic library remains available whenever you want to branch out.

| Chapter | What you learn | Apply it to the returns assistant |
|---|---|---|
| 1. What does a language model do? | Tokens, next-token prediction, transformer intuition, model requests | Trace text into a model response |
| 2. How does it find the right evidence? | Embeddings, RAG, chunking, source scope, retrieval evaluation | Ground a return-policy answer and spot wrong evidence |
| 3. How can the model take an action? | Tool requests, agent loop, host responsibilities, safe retries | Trace an action proposal through permission checks |
| 4. How do you design a useful AI workflow? | Task discovery, prompts, structured outputs, fallbacks, protocols | Specify a narrow, reviewable feature |
| 5. How do you know the system works? | Success criteria, test cases, trajectory evaluation, threat modeling | Evaluate normal, ambiguous, missing-evidence, and risky cases |
| 6. Ship a small, complete solution | Checkpoints, recovery, user learning, capstone | Deliver and explain an end-to-end vertical slice |

The capstone is deliberately narrow: choose one real workflow, state what success means, use a model with relevant evidence or a single tool where needed, validate its outputs, define a safe fallback, and evaluate representative cases. Explain the architecture, risks, cost/latency considerations, and next improvement. Expand only when evidence shows the workflow needs more.

## Optional DeepLearning.AI study

The dashboard links a few relevant courses at each stage. Use them when you want a longer guided treatment or hands-on framework examples. Choose one course that answers your current question; you do not need to complete every linked course. The [course content map](../course-content-map.md) groups the broader catalog by topic, and the [course catalog](../course-catalog.md) is the full dated inventory.

The sequence follows recurring themes across the catalog: prompt and structured-output design; retrieval and context engineering; agent loops, harnesses, and protocols; evaluation and red teaming; then operational practice. The platform’s short lessons synthesize those ideas into one coherent build path, while links are pointers to the providers’ own materials. They are not a claim that every catalog course has been reviewed lesson by lesson.

## How the tracks connect

```mermaid
flowchart LR
  U[User task] --> H[Harness: context, policy, control]
  H --> M[Model]
  M -->|answer or action request| H
  H --> T[Tools and environment]
  T -->|observations| H
  R[Retrieval and memory] --> H
  H <--> S[State and durable execution]
  H --> O[Traces and evaluations]
  O -->|evidence for iteration| H
  D[Data and adaptation] --> M
```

The model is one component in a larger system. The harness controls interaction; tools connect the system to the world; retrieval supplies selected information; state preserves work; traces and evals make behavior inspectable; security limits risk in production.

## Parallel study lanes

- **Build:** agent loop, tools, durable execution.
- **Understand:** model foundations, context and retrieval, inference, data and adaptation.
- **Reliability:** evaluations, observability, safety and security.
- **Delivery:** workflow discovery, prototyping, user iteration, and communication.

These lanes support branching after the guided sequence. Pick based on the product you are building or the gap you want to close. The dashboard stores progress locally in the browser and supports export/import; Markdown notes remain the durable source of truth.
