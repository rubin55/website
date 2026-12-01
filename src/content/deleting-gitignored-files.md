---
tags: [note, command, development]
title: Deleting gitignored files
description: A command that makes a script to remove all files that match the patterns in .gitignore from a Git repository.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:02+02:00
---

```bash
cat .gitignore | sed '/^#.*/ d' | sed '/^\s*$/ d' | sed 's/^/git rm -r ./' > delete_ignored_files
```
