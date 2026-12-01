---
tags: [note, command, operations]
title: List files inside any Docker container
description: How to list all files in a Docker image when you create a temporary container and export it.
created: 2025-12-28T20:18:25+02:00
updated: 2026-06-25T18:09:08+02:00
---

```bash
docker create --name="tmp_container" some:latest
docker export tmp_container | tar -t
docker container rm -v tmp_container
```
