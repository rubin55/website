---
tags: [note, command, howto, operations]
title: Setting a printer as default with CUPS
description: How to list printers and set the default printer with CUPS lpstat and lpoptions.
created: 2023-08-29T09:27:23+02:00
updated: 2026-06-25T18:09:12+02:00
---

To find the available printers, at a terminal type:

```bash
lpstat -p -d
```

Then to pick one as the default lpd printer, type at the terminal:

```bash
lpoptions -d <printer>
```

The lpq command does not give an error no default destination anymore:

```bash
lpq
```
