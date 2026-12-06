window.latestAdvancements = {
  checkedAt: '6 December 2026',
  loop: {
    label: 'RESEARCH PATTERN · 5 FEB 2026',
    title: 'Loop agents: make progress, check, repeat',
    summary: 'A harness can give an agent a small task, inspect the result, record what changed, then start the next task. Anthropic described a multi-agent compiler experiment that used a repeating loop to keep work moving across many sessions.',
    insight: 'The useful advance is persistent orchestration: task boundaries, shared work, test feedback, and saved progress. A loop by itself does not make an agent reliable. Without budgets, a stop rule, isolation, and review, it can repeat mistakes or keep spending.',
    sources: [
      ['Anthropic · Building a C compiler with a team of parallel Claudes', 'https://www.anthropic.com/research/building-c-compiler'],
      ['Anthropic · Harness design for long-running application development', 'https://www.anthropic.com/research/harness-design-long-running-apps'],
    ],
    track: 'harness',
    topic: 'Observe–decide–act loop and stop conditions',
  },
  cards: [
    {
      date: 'APR 15 · PLATFORM RELEASE',
      title: 'Agents are getting their own execution environments',
      summary: 'Agent runtimes are adding controlled workspaces where an agent can inspect files, run commands, and edit code, with compute separated from the orchestration layer.',
      why: 'This makes sandboxing, persistence, and recovery part of the architecture. Treat the workspace like a worker with scoped credentials and a disposable environment.',
      source: ['OpenAI · The next evolution of the Agents SDK', 'https://openai.com/index/the-next-evolution-of-the-agents-sdk/'],
      track: 'tools',
      topic: 'Browser, computer-use, code-execution, and search tools',
    },
    {
      date: 'JUL 28 · PROTOCOL RELEASE',
      title: 'MCP is moving toward stateless, scalable servers',
      summary: 'The 2026-07-28 MCP specification removes protocol-level sessions from Streamable HTTP, adds multi round-trip requests, cache hints, routing headers, and stronger authorization guidance.',
      why: 'Tool integrations now look more like ordinary HTTP services behind load balancers. Keep task state explicit in your application; protocol statelessness does not make the agent workflow stateless.',
      source: ['MCP · The 2026-07-28 Specification', 'https://blog.modelcontextprotocol.io/posts/2026-07-28/'],
      track: 'tools',
      topic: 'MCP and other integration protocols',
    },
    {
      date: 'NOV 17 · API CHANGE',
      title: 'Agent work can run longer in the background',
      summary: 'OpenAI’s API changelog describes two-hour and eight-hour background completion windows for the Responses API public beta.',
      why: 'A request that outlives one HTTP call needs a durable task ID, status checks, cancellation, clear ownership, and safe retries. “Background” is a workflow property, not just a longer timeout.',
      source: ['OpenAI API · Changelog', 'https://developers.openai.com/api/docs/changelog'],
      track: 'durable',
      topic: 'Queues, workflow engines, and long-running jobs',
    },
    {
      date: 'NOV 17 · MODEL RELEASE',
      title: 'Coding and computer-use capability keep advancing',
      summary: 'OpenAI announced GPT-6.2 Astra and Sol with improvements to coding, computer use, professional outputs, and efficiency. These are vendor-reported release claims, not a substitute for evaluating your own tasks.',
      why: 'Better action capability raises the value of good tool boundaries. Test end-to-end task success, permissions, and failure recovery rather than relying on a model benchmark alone.',
      source: ['OpenAI · Product news and updates', 'https://openai.com/news/product-releases/'],
      track: 'evals',
      topic: 'Tool and trajectory evaluation',
    },
    {
      date: 'MAR 24 · RESEARCH PATTERN',
      title: 'Multi-agent systems are using explicit evaluator roles',
      summary: 'One reported long-running app design separates planning, generation, and evaluation into distinct roles, with concrete criteria for judging the output.',
      why: 'Parallel agents help only when work can be divided and results can be checked. Shared files, merge conflicts, evaluator quality, and coordination cost become system design problems.',
      source: ['Anthropic · Harness design for long-running application development', 'https://www.anthropic.com/research/harness-design-long-running-apps'],
      track: 'harness',
      topic: 'Single-agent workflows versus multi-agent delegation',
    },
  ],
};

function latestPage() {
  const data = window.latestAdvancements;
  const studyButton = (track, topic) => `<button class="latest-study-link" data-open-topic="${track}::${esc(topic)}">Study this connection <span>→</span></button>`;
  const sources = (items) => items.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('');
  return `<section class="latest-page">
    <header class="latest-hero"><div><span class="section-kicker">A DATED FIELD NOTE · ${esc(data.checkedAt.toUpperCase())}</span><h1>What’s moving in AI right now?</h1><p>A source-linked snapshot of changes that affect how AI systems are built. It focuses on agents, runtimes, protocols, and evaluation—not every model launch or research paper.</p></div><aside><b>HOW TO READ THIS</b><p>Research results, protocol changes, and vendor releases are labeled separately. A new capability is a reason to run your own evals, not proof it will work for your task.</p></aside></header>
    <section class="latest-feature"><div class="latest-feature-copy"><span class="latest-date">${esc(data.loop.label)}</span><h2>${esc(data.loop.title)}</h2><p>${esc(data.loop.summary)}</p><div class="latest-insight"><b>What changes in the architecture</b><p>${esc(data.loop.insight)}</p></div><div class="latest-sources">${sources(data.loop.sources)}</div>${studyButton(data.loop.track, data.loop.topic)}</div><figure class="loop-diagram" aria-label="A bounded loop agent: select task, act, check, save state, and continue or stop"><figcaption>THE REPEATING WORK CYCLE</figcaption><div class="loop-sequence"><div class="loop-step"><small>01 · SELECT</small><b>Next bounded task</b></div><span class="loop-arrow">→</span><div class="loop-step"><small>02 · ACT</small><b>Model + tools</b></div><span class="loop-arrow">→</span><div class="loop-step"><small>03 · CHECK</small><b>Tests / evaluator</b></div><span class="loop-arrow">→</span><div class="loop-step"><small>04 · SAVE</small><b>State + handoff</b></div></div><p class="loop-return">↻ Continue only while tasks, budget, permissions, and stop rules allow.</p><p class="loop-guardrail">THE LOOP IS A HARNESS PATTERN, NOT A GUARANTEE OF QUALITY</p></figure></section>
    <div class="latest-section-heading"><div><span class="section-kicker">OTHER DEVELOPMENTS</span><h2>Changes worth understanding</h2><p>Each item points to the system design question underneath the headline.</p></div></div>
    <section class="latest-grid">${data.cards.map((item) => `<article class="latest-card"><span class="latest-date">${esc(item.date)}</span><h3>${esc(item.title)}</h3><p>${esc(item.summary)}</p><div class="latest-insight"><b>Why it matters</b><p>${esc(item.why)}</p></div><div class="latest-sources">${sources([item.source])}</div>${studyButton(item.track, item.topic)}</article>`).join('')}</section>
    <footer class="latest-footnote"><span>REFRESHED ${esc(data.checkedAt.toUpperCase())}</span><p>This is a curated snapshot, not a live feed. Product behavior and protocol versions can change; follow the primary sources for implementation details.</p></footer>
  </section>`;
}
