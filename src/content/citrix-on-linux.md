---
tags: [note, command, howto]
title: Citrix on Linux
description: How to create the ICAClient cache directory and copy the region ini files so the Citrix Workspace client works on Linux.
created: 2023-06-19T17:02:04+02:00
updated: 2026-06-25T18:09:01+02:00
---

You have to create '$HOME/.ICAClient/cache' for each user who uses this program and then populate it with the appropriate ini files. Copy paste the below to do this easily:

```bash
mkdir -p $HOME/.ICAClient/cache
cp /opt/Citrix/ICAClient/config/{All_Regions,Trusted_Region,Unknown_Region,canonicalization,regions}.ini $HOME/.ICAClient/
```
