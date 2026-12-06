# Agent loop and harness

**Question:** How does software turn model calls into an agent that can act?

## Topics
- [ ] One model request and response
- [ ] Tool schemas and tool-call messages
- [ ] Observe–decide–act loop and stop conditions
- [ ] Harness responsibilities: context, control, policy, state
- [ ] Context construction, compaction, and handoffs
- [ ] Single-agent workflows versus multi-agent delegation
- [ ] Permissions, budgets, retries, and sandbox boundaries

## Mental model
The model proposes the next response or action. The harness interprets it, checks policy, executes approved operations, returns observations, and decides whether another model turn is needed. An “agent” is this model-plus-runtime-plus-environment system.

## First build
Trace a tiny calculator agent: user asks a question, model requests a calculator tool, host code runs it, result goes back to the model, model returns an answer. Record every message and control-flow decision.

## Questions to answer
- What makes an agent loop different from a single model call?
- Which parts must be deterministic application code?
- How do you prevent the loop from running forever or spending without limit?
