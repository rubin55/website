---
tags: [note, command, howto, operations]
title: Running Oracle on Docker
description: How to log in to the Oracle container registry and run Oracle Database 12.2 Enterprise in Docker with a persistent volume.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:11+02:00
---

Go to https://container-registry.oracle.com, login, agree to EULA for database/enterprise.

```bash
docker login container-registry-frankfurt.oracle.com
docker volume create oracle-data
docker run --rm --detach --interactive --tty --publish 1521:1521 --volume oracle-data:/ORCL --name oracle container-registry-frankfurt.oracle.com/database/enterprise:12.2.0.1-slim
```
