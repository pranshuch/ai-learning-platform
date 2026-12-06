# Model foundations

**Question:** What is a language model doing when it generates?

## Topics
- [ ] Tokens and tokenization
- [ ] Next-token prediction and training objective
- [ ] Transformer intuition: attention, layers, representations
- [ ] Context window, logits, sampling, temperature
- [ ] Pretraining, instruction tuning, preference optimization
- [ ] Model capability versus system capability

## Mental model
A model maps a finite context to a distribution over possible next tokens. Generation repeatedly samples or selects from that distribution, appending each result to the context. It does not directly “look up” truth or execute tools unless a surrounding system gives it those capabilities.

## Questions to answer
- Why can a fluent answer still be wrong?
- What changes when temperature changes?
- Which behaviors come from the model and which from the application around it?

## Notes
Add durable concept notes in `../../notes/` and link them here.
