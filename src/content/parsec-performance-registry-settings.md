---
tags: [note, config, fix]
title: Parsec performance registry settings
description: Two Windows registry settings for network throttling and system responsiveness that stop network problems in Parsec.
created: 2022-12-12T22:20:03+01:00
updated: 2026-06-25T18:09:10+02:00
---

After many attempts at investigating what could be causing issues to Parsec (router settings, QoS, firewalls, etc. etc.) I came upon 2 registry settings that 100% cleared the problem for me. An evening of gaming now generally has N:0/0/0 all the time.

So if it helps someone in the same situation, here they are:

Go to:

```text
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile
```

Modify or create a DWORD (32 bit) key called: `NetworkThrottlingIndex`
set its value to: `ffffffff` (Hexadecimal)

Modify or create a DWORD (32 bit) key called: `SystemResponsiveness`
set its value to: `0` (Hexadecimal)
