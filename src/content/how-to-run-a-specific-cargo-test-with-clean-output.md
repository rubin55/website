---
tags: [note, command, howto, development]
title: How to run a specific Cargo test with clean output
description: A cargo test command that runs one exact test in a crate and shows its output.
created: 2024-07-14T01:39:29+02:00
updated: 2026-06-25T18:09:05+02:00
---

```bash
cargo test --manifest-path wallet_core/Cargo.toml --package wallet --lib -- document::mdoc::tests::test_from_proposed_attributes --exact --show-output
```
