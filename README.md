# AI Engineering Learning Lab

A working learning system for understanding modern AI, from model internals through production agent systems.

## How this workspace is organized

- `curriculum/` — the guided AI engineering curriculum and how the tracks fit together.
- [`curriculum/learning-design-and-sources.md`](curriculum/learning-design-and-sources.md) — the course-site research, learning principles, and technical source policy behind the lessons.
- `tracks/` — independent learning tracks. Work through them in any order; prerequisites are noted in each track.
- `notes/` — durable concept notes, mental models, and mind maps.
- `recaps/` — short retrieval-practice summaries to revisit over time.
- `questionnaires/` — quizzes and interview-style questions, with answers kept separate where useful.
- `progress/` — a portable progress record.
- `website/` — the study platform: original lesson material, system diagrams, lesson-by-lesson software engineering parallels, guided practice, personal notes, progress tracking, and a dated Latest in AI page with primary-source links.
- [`course-catalog.md`](course-catalog.md) — dated index of DeepLearning.AI catalog entries to prioritize and combine into a personal course.
- [`course-content-map.md`](course-content-map.md) — first-pass topic grouping and coverage summaries for all catalog entries.

## Start here

1. Read [`curriculum/learning-map.md`](curriculum/learning-map.md).
2. Open `website/index.html` and choose Study. The lesson itself contains explanations, worked examples, practice, takeaways, and a recall prompt. Your reflection notes save locally; export progress to carry them to another browser.
3. Keep durable explanations in `notes/`, short recall prompts in `recaps/`, and quizzes in `questionnaires/`.
4. Use Roadmap to see all six chapters and open any of the 24 sessions. Study keeps the recommended next lesson in view and offers related routes when you want to branch. Progress and notes are saved in that browser's local storage; use Export/Import to carry them between browsers or devices.
5. Use Bridge to compare familiar software and distributed-systems patterns with AI agent architecture. Each comparison includes the point where the analogy stops being reliable.

## Growing a lesson

Each guided session pairs original explanatory notes with a topic-specific visual, a worked example, a transfer task, a recall check, technical references, and one optional curated video or technical blog for a deeper study pass. The full track library remains available for branching. Write durable notes in the relevant track folder, and add a standalone HTML lesson when a topic benefits from a longer visual walkthrough. Add cross-track mental models to `notes/` and short review prompts to `recaps/`.

## Study loop

For each topic: **learn → explain from memory → answer questions → connect it to a system you have built → record what is still unclear**. Mark a topic complete only when you can explain it and apply it, not just recognize its vocabulary.

## Session design

Sessions are written for an experienced software engineer learning AI engineering. Start from a real system question, connect it to familiar engineering ideas, build a concrete mental model, explain the model/host/tool boundaries, inspect failure modes and tradeoffs, then do retrieval practice and connect the idea to a product or interview scenario. Adjust depth and the next topic based on what remains unclear or most useful.

At the end of a topic cluster, add a concise **ecosystem snapshot** if it helps answer a practical question: representative tools, what they do, selection criteria, alternatives, primary links, and the date checked. Keep fast-changing product comparisons out of the beginner path until they are useful.

Add a **timeline of advancements** when a topic benefits from historical context. Distinguish research, protocol/standards, and product releases; link primary sources; note parallel work and gaps. Avoid implying one straight-line history or a sole inventor when the evidence does not support that.

This is a living map, not a fixed course. New tools and terminology will be added to the relevant track, while the underlying engineering concepts stay organized separately from vendor products. As we learn a topic, add its complete explanation, diagram, examples, ecosystem snapshot, available sourced timeline, and recall practice to the matching track folder as a Markdown note and paired standalone HTML lesson page. Add a concise version to the track's dashboard page, and link to both forms. Keep cross-track mental models in `notes/`, categorized ecosystem references in `landscape/`, and topic timelines in `timelines/`.
