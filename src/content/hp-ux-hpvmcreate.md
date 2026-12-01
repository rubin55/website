---
tags: [note, command, operations]
title: HP-UX hpvmcreate
description: Commands to create a virtual switch and two HP-UX virtual machines with hpvmcreate on HP Integrity VM.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:05+02:00
---

```bash
hpvmnet -c -S labnet -n 0
hpvmcreate -P antares    -O HPUX -c 1 -e 50 -r 1G -a network:lan:vswitch:labnet -a disk:scsi:file:/vmdisks/disk1 -a dvd:scsi::disk:/dev/rdsk/c0t0d0 -l "Central authority server 1"
hpvmcreate -P betelgeuse -O HPUX -c 1 -e 50 -r 1G -a network:lan:vswitch:labnet -a disk:scsi:file:/vmdisks/disk2 -a dvd:scsi::disk:/dev/rdsk/c0t0d0 -l "Central authority server 2"
```
