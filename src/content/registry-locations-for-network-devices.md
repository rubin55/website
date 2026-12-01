---
tags: [note, config, operations]
title: Registry locations for network devices
description: The Windows registry keys for network adapters, hidden adapters included, for network profile names and for device names.
created: 2022-01-03T13:23:52+02:00
updated: 2026-07-09T16:27:57+02:00
---

Network Adapters, including hidden ones:

```text
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\NetworkSetup2\Interfaces
```

Network Profiles, controls network names:

```text
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\NetworkList\Profiles
```

Device Names (user driver key value to find stuff):

```text
HKEY_LOCAL_MACHINE\SYSTEM\ControlSet001\Enum
```
