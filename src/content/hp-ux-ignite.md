---
tags: [note, config, operations]
title: HP-UX ignite
description: An Ignite-UX configuration that selects the software bundles for an HP-UX 11.23 installation.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:06+02:00
---

```text
config:
sw_sel "HPUXBaseOS" {
sw_source = "core"
sd_software_list = "HPUXBaseOS,r=B.11.23,a=HP-UX_B.11.23_IA/PA,v=HP"
}=TRUE


init sw_sel "HPUXBaseAUX" {
sw_source = "core"
sd_software_list = "HPUXBaseAux.SW-DIST HPUXBaseAux.NFS HPUXBaseAux.KernelConfig"
}=TRUE

init sw_sel "FEATURE11i" { sw_source = "core" }=TRUE
init sw_sel "HWEnable11i" { sw_source = "core" }=TRUE
init sw_sel "BUNDLE11i" { sw_source = "core" }=TRUE
init sw_sel "QPKBASE" { sw_source = "core" }=TRUE
init sw_sel "QPKAPPS" { sw_source = "core" }=TRUE

init sw_sel "T1471AA" {
sw_source = "core"
sd_software_list = "T1471AA,r=A.04.50.021,a=HP-UX_B.11.23_IA/PA,v=HP"
}=TRUE

init sw_sel "EnableVxFS" {
sw_source = "core"
sd_software_list = "EnableVxFS,r=B.11.23.07,a=HP-UX_B.11.23_IA/PA,v=HP"
}=TRUE

init sw_sel "B3929DA" {
sw_source = "core"
sd_software_list = "B3929DA,r=B.11.23.0609,a=HP-UX_B.11.23_IA/PA,v=HP"
}=TRUE
```
