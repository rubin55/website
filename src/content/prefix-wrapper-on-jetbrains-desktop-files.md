---
tags: [note, command, development]
title: Prefix wrapper on JetBrains desktop files
description: A sed command that adds a wrapper script to the Exec line of all JetBrains desktop files.
created: 2022-07-28T13:57:11+02:00
updated: 2026-07-09T16:27:57+02:00
---

```bash
find ~/.local/share/applications -type f -name 'jetbrains-*' -exec sed -i "s|Exec=\"/opt|Exec=$HOME/Syncthing/Source/Rubin/scripts/shell/bash_wrapper.sh \"/opt|g" {} \;
```
