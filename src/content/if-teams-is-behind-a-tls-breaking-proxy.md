---
tags: [note, command, fix, operations]
title: If Teams is behind a TLS breaking proxy
description: A certutil command that adds the root CA of a TLS intercepting proxy to the NSS database, so Microsoft Teams on Linux works.
created: 2022-01-17T09:58:00+01:00
updated: 2026-06-25T18:09:06+02:00
---

```bash
certutil -A -n "ROOT-CA" -t "TCu,Cu,Tu" -i /usr/share/ca-certificates/ROOT-CA.crt -d sql:/home/${USER}/.pki/nssdb
```
