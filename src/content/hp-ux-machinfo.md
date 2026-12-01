---
tags: [note, command, operations]
title: HP-UX machinfo
description: How to get the machine serial number on HP-UX 11.11 and on HP-UX 11i v2 on Itanium.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:06+02:00
---

For HP-UX 11.11 the following command also works:

```bash
getconf MACHINE_SERIAL
```

```text
us21628497
```

And for HP-UX 11i v2 on Itanium?-based systems, use the machinfo command:

```bash
machinfo | grep "machine serial"
```

```text
machine serial number = us21628497
```
