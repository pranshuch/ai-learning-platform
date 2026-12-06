# Lesson 1: Trace a tiny agent loop

## Goal

Be able to trace one request from user input to final answer, including the boundary between model output and application code.

## The example

User: “What is 19 × 23? Use the calculator.”

The application gives the model a tool definition such as `calculator(expression: string)`. The model can reply with ordinary text or ask the host to call that tool.

```mermaid
sequenceDiagram
  participant U as User
  participant H as Harness / host code
  participant M as Model
  participant T as Calculator tool
  U->>H: What is 19 × 23? Use the calculator.
  H->>M: Instructions + conversation + tool schema
  M-->>H: Tool request: calculator("19 * 23")
  Note over H: Validate request and apply policy
  H->>T: Run calculator("19 * 23")
  T-->>H: 437
  H->>M: Tool result: 437
  M-->>H: Final response: 19 × 23 = 437.
  H-->>U: 19 × 23 = 437.
```

## Walk the control flow

1. **The host builds a request.** It combines the user's message with system/developer instructions, prior conversation, and the available tool definitions. This is context construction.
2. **The model generates a response.** The response may be final text or a structured tool-call request. The model has described an action; it has not run the calculator.
3. **The host handles the tool request.** It checks that the tool exists, arguments are valid, the caller is authorized, and the request is within policy and budget.
4. **Application code executes the tool.** The calculator runs outside the model and returns a result or an error.
5. **The host adds the observation to the conversation.** The tool result is sent back to the model as new context.
6. **The model continues.** It can make another tool request or return a final answer. The host repeats the loop until a stop condition is met.

## Tiny pseudocode sketch

```text
messages = [instructions, user_message]

repeat up to MAX_TURNS:
    response = model(messages, available_tools)

    if response is final_answer:
        return response.text

    if response is tool_request:
        validate_schema(response)
        authorize(response, current_user)
        result = execute_tool(response.name, response.arguments)
        messages.append(response)
        messages.append(tool_result(result))

return safe_stop_message
```

The loop, validation, authorization, execution, state updates, and stop condition are deterministic application responsibilities. The model's selection of what to say or which action to propose is probabilistic.

## Vocabulary

- **Tool schema:** the machine-readable description of an action and its arguments.
- **Tool call:** the model's structured request that the host invoke an action.
- **Observation:** the result returned by a tool and supplied back to the model.
- **Harness:** the surrounding runtime that assembles context, calls the model, executes allowed tools, manages state, and controls the loop.
- **Trace:** the recorded sequence of events for a run: model calls, tool requests, results, timing, and outcomes.

## What can fail?

| Failure | Example | Useful control |
|---|---|---|
| Bad tool request | Invalid expression or missing argument | Schema validation and clear tool errors |
| Unauthorized action | Model requests an account change | Host-side authorization before execution |
| Tool failure | API timeout | Timeout policy and bounded retry where safe |
| Loop fails to stop | Repeatedly requests the same action | Turn limit, deadline, budget, and completion checks |
| Wrong final answer | Tool result ignored or misreported | Trace inspection and outcome evaluation |

## Mental model

**The model proposes; the harness disposes.** The model proposes text or an action. Trusted host code decides whether that action is allowed, executes it, and supplies the result. An agent is this whole loop interacting with its environment, not just the model call.

## Retrieval practice

1. Explain why the model has not “used a tool” until host code executes its request.
2. Name four checks the host should perform before running a tool.
3. If the calculator returns 437 but the model says 447, where would you look in the trace?
4. What should happen if the model makes tool requests forever?

### Short answers

1. The model emits a structured request; application code must interpret and execute it.
2. Tool allowlist, argument/schema validity, authorization, and policy/budget constraints.
3. Inspect the tool result and subsequent model input/output to determine whether the result was attached correctly or misread.
4. Stop at a configured turn, time, or cost bound and return a safe incomplete response or escalate.

## Connection to what comes next

- **Harness:** owns the loop and trusted checks.
- **Evals:** test whether the right tool was selected and the task completed.
- **Persistence:** records conversation/task state and may preserve progress across interruptions.
- **Observability:** traces expose each model and tool step for debugging.

## History and ecosystem

- See the [agent systems timeline](../../timelines/agent-systems.md) for selected research and product milestones behind this architecture.
- See the [agent runtimes and harnesses snapshot](../../landscape/agent-harness.md) for current SDKs, platform layers, and selection criteria (checked 2026-10-08).
