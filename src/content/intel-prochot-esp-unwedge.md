---
tags: [note, command, howto, fix, operations]
title: Intel PROCHOT ESP unwedge
description: How to find out that the Embedded Controller asserts BD_PROCHOT and clamps the CPU at 400 MHz on a Framework laptop, and an MSR write that disables BD_PROCHOT.
created: 2026-06-18T11:38:41+02:00
updated: 2026-06-25T18:09:07+02:00
---

## BD_PROCHOT is clamping the CPU

This is the well-known Framework Laptop 13th-gen "stuck at 400MHz" bug. The Embedded Controller spuriously asserts the PROCHOT# (processor hot) signal, and because Bi-Directional PROCHOT is enabled, the CPU honors that external signal and clamps itself to its lowest P-state, bypassing the governor.

- MSR 0x1FC (POWER_CTL) = 0xe4005b → bit 0 = 1 = BD_PROCHOT enabled.
- MSR 0x19C (IA32_THERM_STATUS) has the PROCHOT-event-logged bit set across cores (e.g. 0x88102a8a) — the EC has been asserting PROCHOT.
- MSR 0x199 (PERF_CTL) = 0x4000 and 0x774 (HWP_REQUEST) = 0x4040/0x2727 show the firmware-requested ratios that match the 400 MHz clamp.

## Workaround

```bash
modprobe msr
wrmsr -a 0x1FC 0xe4005a
```
