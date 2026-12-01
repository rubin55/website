---
tags: [note, command, operations]
title: Creating and converting QEMU qcow2 images
description: qemu-img commands to create and convert qcow2 images with metadata preallocation, zstd compression and a 2M cluster size.
created: 2023-07-25T23:14:43+03:00
updated: 2026-06-25T18:09:02+02:00
---

```bash
qemu-img create -f qcow2 -o preallocation=metadata,compression_type=zstd,encryption=off,cluster_size=2M,lazy_refcounts=on foo.qcow2 128G

qemu-img convert -f qcow2 -O qcow2 -o preallocation=metadata,compression_type=zstd,encryption=off,cluster_size=2M,lazy_refcounts=on in.qcow2 out.qcow2
```
