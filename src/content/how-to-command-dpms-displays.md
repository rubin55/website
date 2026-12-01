---
tags: [note, command, howto]
title: How to command DPMS displays
description: ddcutil commands that read the DDC/CI power mode of a monitor and turn it on, off or to sleep.
created: 2024-07-15T19:44:28+02:00
updated: 2026-06-25T18:09:05+02:00
---

Show display capabilities, specifically D6, power modes.

```bash
ddcutil capabilities --display 1
```

```text
   Feature: D6 (Power mode)
      Values:
         01: DPM: On,  DPMS: Off
         04: DPM: Off, DPMS: Off
         05: Write only value to turn off display
```

Turn display off:

```bash
ddcutil setvcp d6 05 --display 1
```

Turn display to sleep:

```bash
ddcutil setvcp d6 04 --display 1
```

Turn on display:

```bash
ddcutil setvcp d6 01 --display 1
```
