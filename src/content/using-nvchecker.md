---
tags: [note, command, config, development]
title: Using nvchecker
description: How to configure nvchecker to find new upstream versions of packages with regular expressions, and how to compare and accept the results.
created: 2023-09-15T13:33:31+02:00
updated: 2026-06-25T18:09:14+02:00
---

```bash
pacman -S nvchecker

cat << EOF > $HOME/.config/nvchecker.toml
[__config__]
oldver = "old_ver.json"
newver = "new_ver.json"

[openshift-developer-bin]
source = "regex"
regex = "v\\d+\\.\\d+\\.\\d+"
url = "https://mirror.openshift.com/pub/openshift-v4/clients/odo/"

[openshift-pipelines-bin]
source = "regex"
regex = "\\d+\\.\\d+\\.\\d+"
url = "https://mirror.openshift.com/pub/openshift-v4/clients/pipelines/"

[rcu-bin]
source = "regex"
regex = "d\\d{4}\\.\\d{3}\\([a-z]\\)"
url = "https://files.davisr.me/projects/rcu/download-59ck3sdT/"
EOF

nvchecker

nvtake --all

nvcmp --all
```
