# Selected milestones in agent systems and harnesses

**Scope:** a short history of ideas and developer infrastructure related to the agent loop. This is a selected, source-backed timeline—not a complete history of AI agents and not a claim that any entry was the first work in its area.

**Sources checked: 2026-10-08.** Dates distinguish research publication from product/platform release when possible.

## Timeline

| Date | Milestone | What changed and why it matters |
|---|---|---|
| 2017-06 | Transformer architecture paper | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) proposed an attention-only sequence architecture that was more parallelizable than recurrent approaches. It is a major model-foundation milestone behind today's LLMs, not an agent framework. |
| 2022-10 (preprint) / 2023 (ICLR) | ReAct research pattern | [ReAct](https://arxiv.org/abs/2210.03629) studied interleaving model-generated reasoning traces with actions and environment observations. This made the decide–act–observe loop explicit in LLM task-solving research. |
| 2023-02 | Toolformer research | [Toolformer](https://arxiv.org/abs/2302.04761) explored training language models to decide when to call APIs, what arguments to pass, and how to use returned results. It is a model-training research direction, distinct from a host runtime executing calls. |
| 2023-06 | Structured function calling in a hosted API | [OpenAI announced function calling](https://openai.com/index/function-calling-and-other-api-updates/), letting developers describe functions with JSON Schema and receive structured call arguments. This made a model-to-host tool boundary directly usable in product code. |
| 2024-11 | Model Context Protocol announced | [Anthropic introduced MCP](https://www.anthropic.com/news/model-context-protocol), an open protocol for connecting AI applications to data and tools through client/server implementations. It addresses integration reuse; it does not itself supply an agent's full control loop or guarantee tool authorization. |
| 2025-03 | Agent APIs and SDKs packaged more of the runtime | [OpenAI introduced the Responses API and Agents SDK](https://openai.com/index/new-tools-for-building-agents/) with built-in tools, handoffs, guardrails, and tracing. This marks a product shift toward reusable runtime primitives; the developer still owns application policy and deployment choices. |
| 2025-11 | Long-running harness design made context handoff explicit | [Anthropic described initializer and coding-agent roles](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents), using incremental tasks and artifacts to carry work across context windows. The lesson: context compaction alone does not preserve project progress or create a good work plan. |
| 2026-03 | Multi-agent planning and evaluation applied to long builds | [Anthropic described a planner/generator/evaluator design](https://www.anthropic.com/engineering/harness-design-long-running-apps), combining task decomposition, structured handoff artifacts, and explicit evaluation criteria for long-running application development. This is one reported approach, not proof that multi-agent systems are always better. |
| 2026-04 | Managed agent infrastructure separated runtime components | [Anthropic described managed agents](https://www.anthropic.com/engineering/managed-agents) by virtualizing session logs, the model/tool-routing harness, and the execution sandbox. This highlights a production architecture direction: separate model decision-making from the infrastructure that executes actions. |

## The pattern across milestones

The history is not simply “models got smarter, then agents appeared.” Three threads converged:

1. **Model capability:** architectures and training made broad language and reasoning behavior possible.
2. **Action interface:** research explored interleaved actions and observations; APIs exposed structured tool requests; protocols standardized connections to external systems.
3. **Runtime engineering:** SDKs and harnesses took responsibility for looping, context, permissions, traces, long-running work, and isolation.

## Caveats

- Research papers are not the same thing as production adoption or a shipped API.
- Many ideas have parallel or earlier precursors; this timeline highlights a few influential, well-documented milestones rather than assigning sole invention.
- “Agent” remains a broad and evolving term. Tool calling, workflow orchestration, autonomous execution, and a chat UI are related but not interchangeable.
