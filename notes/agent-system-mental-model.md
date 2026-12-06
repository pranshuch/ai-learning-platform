# Agent system: a layered mental model

An agentic product is a system with a probabilistic decision component inside a deterministic software boundary.

```mermaid
flowchart TD
  A[User request] --> B[Harness assembles context and policy]
  B --> C[Model proposes answer or action]
  C -->|tool request| D[Policy check and tool execution]
  D --> E[Observation]
  E --> B
  C -->|final response| F[User]
  B <--> G[Conversation and task state]
  B --> H[Trace]
  H --> I[Eval and debugging]
```

Keep these questions distinct:

- **Model:** What continuation is likely/helpful given this context?
- **Harness:** What should the model see, and what should happen next?
- **Tools:** What can the system actually do in the world?
- **State:** What must be remembered across turns or failures?
- **Eval:** What evidence shows the behavior is good enough?

This separation is useful for debugging: a failure can come from the model, missing context, a poor tool, control-flow logic, stale state, or a flawed success metric.
