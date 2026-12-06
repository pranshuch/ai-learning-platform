# Ecosystem snapshot: agent runtimes and harnesses

**Checked: 2026-10-08.** This is a representative market snapshot, not a ranking or universal recommendation. Confirm current status and fit before adopting a dependency.

## Frameworks and SDKs

| Option | Language / ownership | Where it fits | Questions to compare |
|---|---|---|---|
| [OpenAI Agents SDK](https://developers.openai.com/api/docs/guides/agents/sdk) | Python and TypeScript SDKs; application owns the runtime | Code-first agent loop with tools, handoffs, guardrails, sessions, tracing | Provider/model requirements, how much orchestration the SDK owns, trace/eval integration |
| [Claude Agent SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/overview) | Python and TypeScript; Anthropic's agent runtime/tooling | Build on Claude's agent loop and tool execution | Claude-specific capabilities versus provider portability; runtime and tool permissions |
| [Google Agent Development Kit (ADK)](https://adk.dev/) | Python, TypeScript, Go, Java, Kotlin | Agent/workflow abstractions, tools, evaluation, and multiple deployment choices | Language fit, model/provider support, workflow style, target hosting |
| [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework) | Python and .NET/C# | Agents plus workflow orchestration, middleware, persistence/checkpoint patterns, hosting integrations | Azure alignment, .NET needs, workflow/checkpoint requirements, provider integrations |

## Runtime and hosting layer

| Option | What it contributes | Tradeoff to understand |
|---|---|---|
| [Cloudflare Agents SDK](https://developers.cloudflare.com/agents/runtime/agents-api/) | Agent API and client runtime built on Cloudflare Durable Objects for per-agent state and realtime connections | Closely tied to Cloudflare's Workers and Durable Objects model; useful when that runtime/edge architecture fits |

## Choosing a starting point

For learning the loop, choose the simplest code-first SDK that you can inspect and run in your preferred language. Compare the boundary it owns: does it only format model calls, or also execute tools, keep sessions, apply guardrails, manage handoffs, persist execution, and record traces? For production, add deployment constraints: provider portability, data residency, permissions, long-running workflow behavior, observability, cost, and team expertise.

**Learning note:** SDKs hide boilerplate but do not remove the need to understand the loop. We will first understand the model-request → host-executes-tool → model-observes-result sequence, then inspect one implementation.
