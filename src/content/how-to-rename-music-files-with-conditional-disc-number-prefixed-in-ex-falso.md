---
tags: [note, howto, config]
title: How to rename music files with conditional disc number prefixed in Ex Falso
description: An Ex Falso rename pattern that adds the disc number in front of the track number only for albums with more than one disc.
created: 2023-06-23T11:52:51+02:00
updated: 2026-06-25T18:09:05+02:00
---

```text
<discnumber=1/1|<tracknumber> <title>|<~#disc>-<tracknumber> <title>>
```
