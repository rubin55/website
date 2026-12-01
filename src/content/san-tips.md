---
tags: [note, config, operations]
title: SAN tips
description: Tips about stripe size, stripe width and data alignment for databases on EMC Symmetrix DMX storage, also with SRDF.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:12+02:00
---

The stripe size should be a power of two multiple of the track size configured on the DMX (a multiple of 32 KB on a DMX-2 and 64 KB on DMX-3), the database, and host I/Os. Alignment of database blocks, Symmetrix tracks, host I/O size, and the stripe size can have considerable impact on database performance. Typical stripe sizes are 64 KB to 256 KB, although the stripe size can be as high as 512 KB or even 1 MB.

- Multiples of 4 physical devices for the stripe width are generally recommended, although this may be increased to 8 or 16 as required for LUN presentation or SAN configuration restrictions as needed. Care should be taken with RAID 5 metavolumes to ensure that members do not end up on the same physical spindles.

- When configuring in an SRDF environment, smaller stripe sizes (32 KB for example), particularly for the redo logs, are recommended. This is to enhance performance in synchronous SRDF environments due to the limit of having only one outstanding I/O per hypervolume on the link.

- Data alignment (along block boundaries) can impact performance. Refer to operating-system-specific documentation to learn how to align data blocks from the host along Symmetrix DMX track boundaries.

- Ensure that volumes used in the same stripe set are located on different physical spindles.

The above is based on EMC's "Oracle Databases on EMC Symmetrix Storage Systems" document. Last, if you use RAID1 or RAID5 devices, you may want to skip mirroring at the LVM level and just do striping.
