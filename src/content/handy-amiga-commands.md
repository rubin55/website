---
tags: [note, command]
title: Handy Amiga commands
description: Useful AmigaDOS commands to change directories, search for files and text, list files and set file protection bits.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:05+02:00
---

```bash
# Change current directory two parent levels up:
cd //

# Search for a file foo recusively on the System: drive:
search System: foo file all

# Search the contents of all files on Temporary: for foo
search Temporary: foo all quiet

# List files (including date and attributes):
list SYS:

# Remove all attributes on file foo:
protect foo

# Make foo deletable, readable and writable:
protect foo drw

# Make foo executable and read-only:
protect foo er

# Make a batch script directly executable and d/r/writable:
protect foo drws foo

# Make foo hidden:
protect foo h
```
