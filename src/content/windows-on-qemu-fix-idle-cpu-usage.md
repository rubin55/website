---
tags: [note, config, fix, operations]
title: Windows on QEMU fix idle CPU usage
description: The Hyper-V enlightenments for the libvirt domain XML that decrease the idle CPU usage of a Windows virtual machine on QEMU.
created: 2023-12-20T10:13:57+01:00
updated: 2026-06-25T18:09:14+02:00
---

See: https://altechnative.net/virtualized-windows-10-idle-cpu-consumption/
And: https://www.qemu.org/docs/master/system/i386/hyperv.html

In the domain XML of your Windows virtual machine, under <features>, configure
the following:

```text
<hyperv mode="custom">
      <relaxed state="on"/>
      <vapic state="on"/>
      <spinlocks state="on" retries="8191"/>
      <vpindex state="on"/>
      <synic state="on"/>
      <stimer state="on"/>
</hyperv>
```
