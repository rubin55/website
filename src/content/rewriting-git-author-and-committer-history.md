---
tags: [note, command, development]
title: Rewriting Git author and committer history
description: A git filter-branch command that changes the author and committer name and email of all commits.
created: 2022-01-03T13:23:52+02:00
updated: 2026-12-01T15:36:00+01:00
---

```bash
git filter-branch -f --env-filter "GIT_AUTHOR_NAME='Jane Doe'; GIT_AUTHOR_EMAIL='jane@example.com'; GIT_COMMITTER_NAME='Jane Doe'; GIT_COMMITTER_EMAIL='jane@example.com';" HEAD
```
