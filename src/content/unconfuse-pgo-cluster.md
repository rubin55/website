---
tags: [note, command, fix, operations]
title: Unconfuse PGO cluster
description: A kubectl command that fixes a Crunchy Data PostgreSQL Operator cluster that does not know it is initialized.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:13+02:00
---

```bash
# https://github.com/CrunchyData/postgres-operator/issues/1959
kubectl exec -it common-db-566d5f8787-rdqbw -n some-namespace -- touch "/crunchyadm/pgha_initialized"
```
