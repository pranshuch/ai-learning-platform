# Durable execution and state

**Question:** How do agent tasks survive retries, downtime, and long waits?

## Topics
- [ ] Conversation state versus task state versus durable storage
- [ ] Checkpoints, event logs, and resumability
- [ ] Retries, idempotency, and duplicate side effects
- [ ] Queues, workflow engines, and long-running jobs
- [ ] Human approval and waiting for external events
- [ ] Durable Objects as a Cloudflare-specific actor/storage primitive
- [ ] Choosing stateful actors versus general workflow orchestration

## Mental model
Persistence preserves facts. Durable execution preserves progress through a process. A database can remember what happened; a workflow runtime can additionally know which steps completed and safely resume after failure.
