---
tags: [note, howto, config]
title: Pipewire rate settings
description: How to find the sample rates that the sound hardware supports and configure PipeWire to switch to the sample rate of the file that plays.
created: 2023-11-03T11:38:58+01:00
updated: 2026-07-09T16:27:57+02:00
---

Check supported rates by hardware:

```bash
cat /proc/asound/card0/codec#2|grep rates
```

Place a default pipewire.conf:

```bash
mkdir -p ~/.config/pipewire
cp /usr/share/pipewire/pipewire.conf ~/.config/pipewire/pipewire.conf
```

In that file set default.clock.allowed-rates with rates supported by hardware:

```text
default.clock.allowed-rates = [ 32000 44100 48000 88200 96000 176400 192000 ]
```

Restart pipewire:

```bash
systemctl --user restart pipewire
```

Observe that a given file playing now parameterizes the hardware correctly:

```bash
cat /proc/asound/card0/pcm0p/sub0/hw_params
```
