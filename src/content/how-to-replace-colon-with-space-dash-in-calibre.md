---
tags: [note, howto, config]
title: How to replace colon with space dash in Calibre
description: Calibre template expressions that replace a colon in a book title with a space and a dash, also with a series index.
created: 2023-06-19T17:02:04+02:00
updated: 2026-06-25T18:09:05+02:00
---

```text
{title:re(:, -)}

{series_index:0>2s} {title:re(:, -)}
```
