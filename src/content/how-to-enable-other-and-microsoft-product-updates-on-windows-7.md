---
tags: [note, command, howto, operations]
title: How to enable other and Microsoft product updates on Windows 7
description: A PowerShell script that registers the Microsoft Update service on Windows 7, so it also gets updates for other Microsoft products.
created: 2023-07-28T11:38:02+03:00
updated: 2026-06-25T18:09:05+02:00
---

```powershell
$ServiceManager = New-Object -ComObject "Microsoft.Update.ServiceManager"
$ServiceManager.ClientApplicationID = "My App"
$ServiceManager.AddService2( "7971f918-a847-4430-9279-4a52d1efe18d",7,"")
```
