---
slug: kv-cache-dimension-correctness-nvidia-model-optimizer
title: What I Learned Fixing KV-Cache Dimension Calculation in NVIDIA Model Optimizer
summary: Why inferring attention head dimensions from hidden_size / num_attention_heads fails on modern LLMs and pruned checkpoints, and how upstream PR porting works.
publishedAt: 2026-11-02
category: Open Source
attributionScope: Upstream credited co-author contribution (original PR #2484, merged upstream PR #3009)
tags: [NVIDIA Model Optimizer, Python, PyTorch, KV-Cache, Open Source]
---

During model architecture search and pruning in NVIDIA Model Optimizer's Puzzletron pipeline, estimating the KV-cache memory footprint of candidate Transformer blocks requires knowing the attention head dimension (`head_dim`).

## The Hidden Assumption in `n_embd // n_head`

Previously, `calculate_kv_dim` inferred head size by dividing `n_embd // n_head`. That assumption breaks in two real scenarios documented in [NVIDIA/Model-Optimizer#2482](https://github.com/NVIDIA/Model-Optimizer/issues/2482):

1. **Models with explicit `head_dim`:** Architectures such as Mistral-Small-24B, gpt-oss-20b, and Gemma-3-12B configure `head_dim` independently of `hidden_size / num_attention_heads`.
2. **Hidden-size pruning candidates:** When Puzzletron evaluates a candidate block whose `hidden_size` has been pruned while keeping `num_attention_heads` and per-head dimension fixed, dividing the pruned `n_embd` by `n_head` underestimates the real `head_dim` and misprices KV-cache memory.

## Configuration Precedence & Backward Compatibility

In original PR `#2484`, I added an optional `head_dim` parameter to `calculate_kv_dim` so the model config's explicit `head_dim` takes precedence over `n_embd // n_head`, while preserving existing call sites when `head_dim` is unset.

Because `#2484` targeted `feature/puzzletron_v2` and `main` subsequently diverged (renaming `num_kv_heads` to `num_key_value_heads`), another contributor (`@soksof`) ported the fix onto `main` in merged upstream [PR #3009](https://github.com/NVIDIA/Model-Optimizer/pull/3009) with explicit `Co-authored-by: musi22` credit and expanded unit tests in `tests/unit/torch/puzzletron/test_kv_dim.py`.

## Takeaways for Open-Source Contributions

- **Test the exact failure invariants:** Unit tests showing both smaller/larger explicit `head_dim` and constant KV-cache memory across pruned `n_embd` values made the fix trivial to port across branches.
- **Credit & clarity matter:** Being accurate about which PR you authored (`#2484`) and which upstream PR landed on `main` (`#3009`) builds trust with maintainers and engineering teams alike.
