---
tags: [note, command, operations]
title: Check MHz, temperature and battery in loop
description: A Bash loop that shows the highest CPU clock speed, the temperature and the battery status every second.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:01+02:00
---

```bash
clear; while true; do echo -n "MHz: $(cat /proc/cpuinfo | grep MHz | awk '{ print $4 }' | sort -nr | head -n1), Temperature: $(sensors |grep temp1: | awk '{ print $2}' | head -n1), Battery: $(battery.sh)" ; echo ""; sleep 1; done
```
