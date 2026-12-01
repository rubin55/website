---
tags: [note, command, operations]
title: Docker vEthernet set device to private
description: A PowerShell command that sets the Docker vEthernet network adapter on Windows to the private network category.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:03+02:00
---

```powershell
Set-NetConnectionProfile -interfacealias "vEthernet (DockerNAT)" -NetworkCategory Private
```
