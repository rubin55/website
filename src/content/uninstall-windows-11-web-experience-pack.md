---
tags: [note, command, operations]
title: Uninstall Windows 11 Web Experience Pack
description: How to remove the Windows 11 Web Experience Pack with winget, or fully with PowerShell for all users and new users.
created: 2022-02-02T10:47:50+01:00
updated: 2026-06-25T18:09:13+02:00
---

Using winget:

```powershell
winget uninstall MicrosoftWindows.Client.WebExperience_cw5n1h2txyewy
```

Or more thoroughly using pwsh:

```powershell
# Remove the installed package for each user
Get-AppxPackage -AllUsers | Where-Object {$_.Name -like "*WebExperience*"} | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue
# Remove the provisioned package for new users
$AppxRemoval = Get-AppxProvisionedPackage -Online | Where-Object {$_.PackageName -like "*WebExperience*"}
ForEach ( $App in $AppxRemoval) {
    Remove-AppxProvisionedPackage -Online -PackageName $App.PackageName
}
```
