---
tags: [note, command, development]
title: Android commands
description: Android shell commands to get the version and SDK level, list properties, features and packages, inspect the camera, and change or disable the default launcher.
created: 2025-05-15T16:56:49+02:00
updated: 2026-06-25T18:09:00+02:00
---

```bash
# Get Android version
getprop ro.build.version.release

# Get SDK version
getprop ro.build.version.sdk

# Complete list of properties
getprop

# Ask package manager for features
pm list features

# Get detailed information about the camera
dumpsys media.camera

# List installed packages
cmd package list packages

# Show current default launcher
cmd shortcut get-default-launcher

# Set the default launcher
cmd package set-home-activity "com.google.android.tvlauncher/com.google.android.tvlauncher.MainActivity"

# Disable the default launcher
pm disable-user --user 0 com.google.android.tvlauncher

# Disable the fallback launcher
pm disable-user --user 0 com.google.android.tungsten.setupwraith
```
