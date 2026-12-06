# Evals, traces, and observability

**Question:** How do we tell whether an AI system works and why it failed?

## Topics
- [ ] Define task success and quality dimensions
- [ ] Build a representative evaluation dataset
- [ ] Exact checks, schema checks, and model-based graders
- [ ] Tool and trajectory evaluation
- [ ] Trace/span instrumentation and cost/latency metrics
- [ ] Regression testing, online feedback, and monitoring
- [ ] Judge reliability, stochasticity, and contamination

## Mental model
An eval is an experiment with a task sample, a system version, a success criterion, and a measurement method. A trace explains one run; a dataset eval compares behavior across many runs. Neither alone proves production quality.
