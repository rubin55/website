---
tags: [note, config, fix, operations, dutch]
title: Make UAC prompts work over RDP
description: The local security policy settings that stop UAC prompts from closing an RDP session. Written partly in Dutch.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:08+02:00
---

Omdat anders je RDP sessie dicht gaat bij een UAC prompt:

Onder Computer Configuration / Policies / Administrative Templates / Windows settings / Security settings / Local policies / Security Options

- User Account Control: Switch to the secure desktop when prompting for elevation policy = Disabled
- User Account Control: Allow UIAccess application to prompt for elevation without using the secure desktop policy = Enabled
