---
tags: [note, command, operations]
title: Kubernetes change default resource quota on Rancher
description: A kubectl annotate command that changes the default CPU, memory and storage resource quota of a Rancher project namespace.
created: 2022-02-02T16:45:00+01:00
updated: 2026-06-25T18:09:07+02:00
---

```bash
kubectl annotate --overwrite ns ${PROJECT_NAMESPACE} field.cattle.io/resourceQuota='{"limit":{"limitsCpu":"1000m","limitsMemory":"1Gi","requestsCpu":"1000m","requestsMemory":"1Gi","requestsStorage":"1Gi"}}'
```
