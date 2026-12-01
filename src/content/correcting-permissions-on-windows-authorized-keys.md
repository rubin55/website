---
tags: [note, command, fix, operations]
title: Correcting permissions on Windows authorized keys
description: A PowerShell script that sets the correct ACL on the OpenSSH administrators_authorized_keys file on Windows.
created: 2022-06-28T22:34:32+02:00
updated: 2026-06-25T18:09:02+02:00
---

```powershell
$acl = Get-Acl C:\ProgramData\ssh\administrators_authorized_keys
$acl.SetAccessRuleProtection($true, $false)
$administratorsRule = New-Object system.security.accesscontrol.filesystemaccessrule("Administrators","FullControl","Allow")
$systemRule = New-Object system.security.accesscontrol.filesystemaccessrule("SYSTEM","FullControl","Allow")
$acl.SetAccessRule($administratorsRule)
$acl.SetAccessRule($systemRule)
$acl | Set-Acl
```
