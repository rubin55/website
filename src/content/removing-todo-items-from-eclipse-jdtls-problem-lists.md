---
tags: [note, config, development]
title: Removing TODO items from Eclipse jdtls problem lists
description: The Eclipse JDT setting that stops jdtls from showing TODO and FIXME comments in the problem list.
created: 2026-10-30T23:46:05+01:00
---

Create or update `.settings/org.eclipse.jdt.core.prefs` in the project root
with the following setting:

    org.eclipse.jdt.core.compiler.taskTags=

The empty value for `taskTags` makes zero task tags like `TODO`, `FIXME`, etc
candidates for the problem list.
