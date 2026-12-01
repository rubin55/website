---
tags: [note, command, operations]
title: Kubernetes delete everything
description: A kubectl command that deletes all resources in a namespace. You must delete persistent volume claims and secrets manually.
created: 2022-02-02T16:45:00+01:00
updated: 2026-06-25T18:09:07+02:00
---

```bash
kubectl delete all --all
```

Do pvc and secrets manually afterwards.
