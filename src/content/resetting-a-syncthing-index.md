---
tags: [note, command, operations]
title: Resetting a Syncthing index
description: A curl command that resets the index of a Syncthing folder through the REST API.
created: 2022-01-03T13:23:52+02:00
updated: 2026-07-09T16:27:57+02:00
---

```bash
curl -X POST -H "X-API-Key: abc123" http://localhost:8384/rest/system/reset?folder=default
```
