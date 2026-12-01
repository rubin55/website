---
tags: [note, command]
title: X11 screen and input rotation
description: xrandr and xinput commands that rotate the screen and the touch input to all four orientations.
created: 2022-09-29T00:11:36+02:00
updated: 2026-06-25T18:09:15+02:00
---

```bash
xrandr -o normal
xinput set-prop $ID "Coordinate Transformation Matrix" 1 0 0 0 1 0 0 0 1

xrandr -o left
xinput set-prop $ID "Coordinate Transformation Matrix" 0 -1 1 1 0 0 0 0 1

xrandr -o inverted
xinput set-prop $ID "Coordinate Transformation Matrix" -1 0 1 0 -1 1 0 0 1

xrandr -o right
xinput set-prop $ID "Coordinate Transformation Matrix" 0 1 0 -1 0 1 0 0 1
```
