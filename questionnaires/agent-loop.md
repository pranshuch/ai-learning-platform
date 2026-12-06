# Agent loop — retrieval practice

Try to answer before opening the answer key.

1. In one sentence, distinguish a model from an agent.
2. Trace the messages and control flow when the model requests a tool.
3. Why should the host application validate a tool request even when it came from the model?
4. Name three termination or budget controls for an agent loop.
5. A task takes ten minutes and calls an external API. What can fail, and which parts need persistence or idempotency?
6. What would you capture in a trace to debug the wrong tool being selected?

## Answer key

1. A model generates outputs from context; an agent system wraps a model in a control loop with tools, state, and policies to pursue a task.
2. User input → model request → tool-call output → host validates and executes tool → tool result is appended as an observation → model request resumes → final answer or another tool call.
3. Model outputs are suggestions; validation enforces schemas, permissions, and application invariants at the trusted boundary.
4. Maximum turns, wall-clock deadline, token/cost budget, cancellation, or explicit completion criteria.
5. Process interruption, timeout, duplicate request, and partial side effects. Persist checkpoints and use idempotency keys or deduplication around external effects; retry only with known semantics.
6. Inputs/context, model/version/config, available tool schemas, tool request and arguments, policy decision, tool result/error, timestamps/latency, and final outcome.
