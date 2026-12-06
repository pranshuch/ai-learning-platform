# Learning design and source basis

**Research pass:** 6 December 2026. **Purpose:** make this project a visual, source-backed study experience for applied AI engineering. “Best” is not an objective ranking; this is a focused review of strong, openly accessible examples relevant to this course.

## What was reviewed

| Example | What the public material demonstrates | What we take from it |
|---|---|---|
| [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course/) | Animated lessons, interactive visualizations, coding exercises, checks for understanding, and quizzes. Its neural-network exercise asks learners to predict an output, change a parameter, then compare their prediction with the resulting diagram. | Make the learner predict, manipulate a system, observe the result, and explain why. Use a check immediately beside the visual it tests. |
| [3Blue1Brown: Neural Networks and LLMs](https://www.3blue1brown.com/topics/neural-networks) | Visual explanations build intuition around a concrete problem, then reveal the underlying mechanics in deliberate steps. | Start with a real, drawable question. Reveal only enough machinery to answer that question; use labels and motion to show causal relationships. |
| [DeepLearning.AI: Agentic AI](https://www.deeplearning.ai/courses/agentic-ai) | A sequence from task decomposition and autonomy to reflection, tools, evaluation/error analysis, and more complex planning and multi-agent patterns; includes code examples and labs. | Teach patterns as choices with tradeoffs, and make the learner implement and evaluate one before advancing to more complex orchestration. |
| [DeepLearning.AI: Retrieval Augmented Generation](https://www.deeplearning.ai/courses/retrieval-augmented-generation) | Five modules move from RAG basics through retrieval, vector databases, generation, and production. Its assignments build a system progressively and compare search methods on concrete tasks. | Build one running system in increments; compare alternatives with the same inputs and criteria. Keep a system-level result, not just isolated definitions. |
| [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/) | Written chapters combine concept explanations with runnable code, a model/data/tool workflow, and end-of-chapter quizzes. The maintainers explicitly favor written materials and coding exercises that remain useful. | Pair diagrams with inspectable code or artifacts when implementation is the learning goal. Keep a text route for learners who cannot or do not want to run code. |
| [fast.ai Practical Deep Learning](https://course.fast.ai/) | The course begins with working applications, then uses notebooks, lessons, and a book to unpack how they work. | Start from a product-shaped outcome, then open the internals in layers; use a cumulative project to connect concepts. |

These are examples, not a claim to have exhaustively ranked the internet or completed every paid course. We reviewed the openly available course structure and selected lesson pages/materials linked here. DeepLearning.AI course pages and outlines describe coverage; they are not substitutes for inspecting every video, lab, and assessment. Course claims in our map are therefore described as topic coverage, not as a claim that our platform equals the course.

## Learning principles

- **Words and diagrams work together when each adds information.** Mayer’s multimedia-learning research supports combining relevant words and graphics; it also warns against redundant on-screen text and clutter. A diagram in this platform must explain a relationship, transformation, boundary, or comparison—not decorate a paragraph. See the [multimedia principle](https://www.cambridge.org/core/books/abs/cambridge-handbook-of-multimedia-learning/multimedia-principle/D09A773C7C5C214FA19D4C9841FBC83B) and [research review of multimedia design principles](https://agupubs.onlinelibrary.wiley.com/doi/10.1111/jcal.12197).
- **Show an example before asking a novice to solve the whole task.** Worked examples can reduce unnecessary search during early learning; then remove support gradually. The effect depends on prior knowledge and task complexity, so experienced learners should be able to skip/reveal scaffolding. See [worked-example research](https://www.sciencedirect.com/science/article/pii/S0959475213000820).
- **Ask for retrieval, not recognition alone.** A short closed-book explanation or prediction, followed by feedback, supports later retention better than rereading alone in the studies reviewed. Use an answerable prompt and reveal feedback after the attempt. See [Roediger and Karpicke](https://journals.sagepub.com/doi/10.1111/j.1467-9280.2006.01693.x).
- **Build toward transfer.** The learner should apply a mental model to a new AI workflow, not just repeat a definition. The course will keep one running capstone and add unfamiliar cases as stages progress.

## Technical source policy

Catalog blurbs help us select topics, but they are not the technical authority for a lesson. When a lesson states a technical rule, link to a primary source such as an official specification, implementation documentation, security guidance, or research paper. Examples already reviewed:

- The [Model Context Protocol specification](https://modelcontextprotocol.io/specification/2026-07-28) defines hosts, clients, servers, tools, and trust considerations; the current [tool documentation](https://modelcontextprotocol.io/docs/concepts/tools) specifies discovery and invocation behavior.
- [OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling) and [structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs) document API behavior and constraints. Provider-specific behavior must be labeled as such, not presented as a universal model rule.
- [OpenAI token counting](https://developers.openai.com/api/docs/guides/token-counting) and its [embeddings guide](https://developers.openai.com/api/docs/guides/embeddings) explain practical API token accounting and vector representations; [Stripe idempotent requests](https://docs.stripe.com/api/idempotent_requests) gives a concrete retry contract; [Temporal durable execution](https://docs.temporal.io/durable-execution) documents replay and recovery semantics for one specific workflow runtime.
- [Anthropic’s agent patterns](https://www.anthropic.com/research/building-effective-agents) distinguishes composable workflows from agents and recommends starting simply, then adding complexity when evaluations justify it. Its [agent-evaluation guide](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) describes eval tasks, transcripts, and an iteration loop.
- The current [OWASP 2026 LLM risk list](https://genai.owasp.org/top-10-for-llm-applications-2026/) is the reference for the security unit; guidance is versioned because risk lists change.
- DeepLearning.AI’s [Agentic AI outline](https://www.deeplearning.ai/courses/agentic-ai) and [RAG outline](https://www.deeplearning.ai/courses/retrieval-augmented-generation) help align the merged path with the user’s chosen course family.

## This course’s visual spine

The guided route follows one realistic product case: a store returns assistant. It begins with the model’s input and output, adds current policy evidence, crosses the tool and permission boundary, then evaluates and recovers the full workflow. This gives each new concept a job in a system instead of presenting topics as a list.

Visual inspiration is drawn from the *teaching patterns* in Google MLCC and 3Blue1Brown: reveal a process in steps, show direction and dependency, and let a learner predict or inspect a consequence. The platform’s diagrams are original HTML/CSS illustrations. They do not reuse third-party artwork or imply that a conceptual drawing is measured model behavior. For example, the embedding map is explicitly illustrative, and the generation slider is a toy distribution rather than model output. Source links sit beside each diagram so a learner can move from intuition to the provider’s deeper treatment.

The 24-session path is six connected chapters: model mechanics; evidence and retrieval; tool actions; feature design; evaluation and risk; then production and a capstone. Finishing a lesson advances the guided route; the home page also offers related study choices. Optional DeepLearning.AI courses and primary technical documentation add depth without being prerequisites.

The new **Bridge** section makes the architecture connection explicit. It places the model inside an application-controlled runtime, then maps every guided lesson to a relevant software or distributed-systems pattern. Each comparison names its limit: an API-shaped response can still be wrong, vector distance is not truth, a timeout does not prove an action failed, and a transcript is not durable workflow state. This helps learners reuse their engineering intuition without treating probabilistic model behavior as ordinary deterministic service behavior.

## How a lesson should be built

Each visual study card should contain:

1. **A question and learning goal** specific enough to answer by the end.
2. **One explanatory infographic** that carries the main idea. Label elements, show direction/causality, and make any interactive element change or reveal useful information.
3. **A worked case** using realistic data, with each step visible.
4. **A transfer task** that asks the learner to apply the idea to a different workflow or failure.
5. **A recall check with feedback** and a link to the source material behind the technical claims.

No paragraph should stand alone as an unsourced “AI explanation.” Draft from the cited material, verify the example against the source, keep vendor-specific behavior explicit, and record gaps rather than smoothing them into confident prose. Where the sources disagree or leave a question open, show the uncertainty and invite comparison.

## Current gap

The existing 24-session explanations began as general topic summaries before this review. This pass adds a source link and a topic-specific, clickable infographic to each guided session, but that does not make every explanation fully verified. The course website examples and public course outlines have been reviewed; every technical statement still needs line-by-line review against its linked primary source before we call the curriculum finished. The diagrams are a first visual prototype, and learner testing is still needed to know whether they teach effectively.
