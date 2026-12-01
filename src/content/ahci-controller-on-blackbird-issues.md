---
tags: [note, operations]
title: AHCI controller on Blackbird issues
description: A kernel log of an EEH event where the built-in SATA AHCI controller on a Raptor Blackbird POWER9 board freezes and becomes unavailable.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:00+02:00
---

```text
[  614.299822] ahci 0002:01:00.0: AHCI controller unavailable!
[  614.300153] EEH: Frozen PHB#2-PE#fd detected
[  614.300168] EEH: PE location: UOPWR.D100002-Node0-Builtin SATA, PHB location: N/A
[  614.300177] EEH: Frozen PHB#2-PE#fd detected
[  614.300182] EEH: Call Trace:
[  614.300389] EEH: [c000000000047878] eeh_dev_check_failure.part.2+0x2b8/0x530
[  614.300408] EEH: [c0000000000483ac] eeh_check_failure+0xfc/0x140
[  614.300428] EEH: [c00800000a33051c] ahci_scr_read+0xe4/0x120 [libahci]
[  614.300451] EEH: [c00800000a2621c4] sata_scr_read+0xac/0xe0 [libata]
[  614.300474] EEH: [c00800000a27dc68] ata_eh_link_autopsy+0xb0/0xec0 [libata]
[  614.300505] EEH: [c00800000a27eac8] ata_eh_autopsy+0x50/0x190 [libata]
[  614.300538] EEH: [c00800000a28d320] sata_pmp_error_handler+0x28/0x70 [libata]
[  614.300565] EEH: [c00800000a3342f0] ahci_error_handler+0x78/0x100 [libahci]
[  614.300596] EEH: [c00800000a28252c] ata_scsi_port_error_handler.constprop.11+0x1d4/0x4f0 [libata]
[  614.300642] EEH: [c00800000a282a14] ata_scsi_error+0x1cc/0x2b0 [libata]
[  614.300682] EEH: [c00000000094ba10] scsi_error_handler+0x140/0x7c0
[  614.300700] EEH: [c00000000018ea6c] kthread+0x1ac/0x1c0
[  614.300717] EEH: [c00000000000b75c] ret_from_kernel_thread+0x5c/0x80
[  614.300735] EEH: This PCI device has failed 1 times in the last hour and will be permanently disabled after 5 failures.
[  614.300735] EEH: Notify device drivers to shutdown
[  614.300736] EEH: Beginning: 'error_detected(IO frozen)'
[  614.300738] EEH: PE#fd (PCI 0002:01:00.0): driver not EEH aware
[  614.300739] EEH: Finished:'error_detected(IO frozen)' with aggregate recovery state:'none'
[  614.300741] EEH: Collect temporary log
[  614.300761] EEH: of node=0002:01:00.0
[  614.300763] EEH: PCI device/vendor: 92351b4b
[  614.300765] EEH: PCI cmd/status register: 00100547
[  614.300766] EEH: PCI-E capabilities and status follow:
[  614.300774] EEH: PCI-E 00: 0012e010 00008702 00002050 00033c22 
[  614.300780] EEH: PCI-E 10: 10220000 00000000 00000000 00000000 
[  614.300781] EEH: PCI-E 20: 00000000 
[  614.300781] EEH: PCI-E AER capability register set follows:
[  614.300790] EEH: PCI-E AER 00: 00010001 00000000 00000000 00062030 
[  614.300796] EEH: PCI-E AER 10: 00000000 00002000 00000140 00000000 
[  614.300802] EEH: PCI-E AER 20: 00000000 00000000 00000000 00000000 
[  614.300804] EEH: PCI-E AER 30: 00000000 00000000 
[  614.300806] PHB4 PHB#2 Diag-data (Version: 1)
[  614.300806] brdgCtl:    00000002
[  614.300808] RootSts:    00010040 00402000 a0220008 00100107 00004000
[  614.300808] RootErrSts: 00000054 00000000 00000081
[  614.300809] sourceId:   01000000
[  614.300810] PhbSts:     0000001c00000000 0000001c00000000
[  614.300811] Lem:        0000000108000000 0000000000000000 0000000100000000
[  614.300812] PhbErr:     0000088000000000 0000008000000000 2148000098000240 a008400000000000
[  614.300813] RxeArbErr:  0000000000000040 0000000000000040 20fd010000000000 0000000000000000
[  614.300814] RegbErr:    0000000c90000000 0000000810000000 8800000c00000000 0000000007011000
[  614.300816] PE[0fd] A/B: 8710002401000000 8000000000000000
[  614.300818] EEH: Reset with hotplug activity
[  615.394495] ata3: failed to resume link (SControl FFFFFFFF)
[  615.394508] ata3: SATA link down (SStatus FFFFFFFF SControl FFFFFFFF)
[  615.394897] WARNING: CPU: 11 PID: 202 at drivers/ata/libata-core.c:6679 ata_port_detach+0x8c/0x1f0 [libata]
[  615.394898] Modules linked in: fuse nft_fib_inet nft_fib_ipv4 nft_fib_ipv6 nft_fib nft_reject_inet nf_reject_ipv4 nf_reject_ipv6 nft_reject nft_ct nf_tables_set bonding nft_chain_nat_ipv6 nf_conntrack_ipv6 nf_defrag_ipv6 nf_nat_ipv6 nft_chain_route_ipv6 nft_chain_nat_ipv4 nf_conntrack_ipv4 nf_defrag_ipv4 nf_nat_ipv4 nf_nat nf_conntrack libcrc32c nft_chain_route_ipv4 ip6_tables nft_compat ip_set nf_tables nfnetlink i2c_dev sunrpc snd_usb_audio snd_usbmidi_lib snd_hwdep snd_rawmidi snd_seq snd_seq_device snd_pcm snd_timer snd soundcore xts ofpart at24 vmx_crypto ipmi_powernv powernv_flash ipmi_devintf mtd ipmi_msghandler ibmpowernv opal_prd uio_pdrv_genirq uio ip_tables ext4 mbcache jbd2 sd_mod sg amdgpu ast drm_vram_helper mfd_core i2c_algo_bit gpu_sched drm_kms_helper syscopyarea sysfillrect sysimgblt fb_sys_fops ttm drm ahci libahci libata tg3 nvme nvme_core drm_panel_orientation_quirks
[  615.394922] CPU: 11 PID: 202 Comm: eehd Kdump: loaded Not tainted 4.18.0-193.28.1.el8_2.ppc64le #1
[  615.394923] NIP:  c00800000a264fb4 LR: c00800000a264fa4 CTR: c000000000ddb720
[  615.394925] REGS: c000000f2367f770 TRAP: 0700   Not tainted  (4.18.0-193.28.1.el8_2.ppc64le)
[  615.394925] MSR:  9000000000029033 <SF,HV,EE,ME,IR,DR,RI,LE>  CR: 28002484  XER: 20040000
[  615.394928] CFAR: c00800000a27a374 IRQMASK: 0 
               GPR00: c00800000a264fa4 c000000f2367f9f0 c00800000a2b0d00 0000000000000000 
               GPR04: 0000000000000000 c000000f2e2296f8 0000000028008482 c0000000000205b0 
               GPR08: c000000f1392df80 0000000000000001 0000000000000000 c00800000a28fb50 
               GPR12: c000000000ddb720 c000000fff6f8a00 c00000000018e8c8 c000000f2c1f6d80 
               GPR16: 0000000000000000 0000000000000000 0000000000000000 0000000000000000 
               GPR20: 0000000000000000 0000000000000000 0000000000000000 c000000f213f0058 
               GPR24: c000000f23862000 0000000000000000 c000000f238aa0c0 c00800000a4b54c0 
               GPR28: 0000000000000000 c00800000a4b5430 c000000f2c0c8000 0000000000000000 
[  615.394942] NIP [c00800000a264fb4] ata_port_detach+0x8c/0x1f0 [libata]
[  615.394946] LR [c00800000a264fa4] ata_port_detach+0x7c/0x1f0 [libata]
[  615.394947] Call Trace:
[  615.394951] [c000000f2367f9f0] [c00800000a264fa4] ata_port_detach+0x7c/0x1f0 [libata] (unreliable)
[  615.394956] [c000000f2367fa30] [c00800000a2651e0] ata_pci_remove_one+0x48/0x80 [libata]
[  615.394957] [c000000f2367fa60] [c00800000a4b032c] ahci_remove_one+0x34/0x50 [ahci]
[  615.394960] [c000000f2367fa80] [c0000000007d5e4c] pci_device_remove+0x6c/0x120
[  615.394962] [c000000f2367fac0] [c0000000008e9174] device_release_driver_internal+0x2d4/0x3f0
[  615.394964] [c000000f2367fb10] [c0000000007bff68] pci_stop_and_remove_bus_device+0xb8/0x110
[  615.394966] [c000000f2367fb50] [c0000000000720a0] pci_hp_remove_devices+0x90/0x130
[  615.394968] [c000000f2367fbe0] [c00000000004e8ac] eeh_reset_device+0xe4/0x250
[  615.394970] [c000000f2367fc80] [c00000000004dff0] eeh_handle_normal_event+0x690/0xa30
[  615.394971] [c000000f2367fd60] [c00000000004f0a8] eeh_event_handler+0x118/0x1a0
[  615.394973] [c000000f2367fdc0] [c00000000018ea6c] kthread+0x1ac/0x1c0
[  615.394975] [c000000f2367fe30] [c00000000000b75c] ret_from_kernel_thread+0x5c/0x80
[  615.394976] Instruction dump:
[  615.394977] 480176dd 60000000 e87e0010 7fe4fb78 4802abbd e8410018 7fc3f378 480152c1 
[  615.394980] 60000000 813e0020 69290400 7929b7e2 <0b090000> 387e3d58 4802a785 e8410018 
[  615.394983] ---[ end trace 34a1a708db9c961c ]---
[  615.395548] sd 2:0:0:0: [sda] Synchronizing SCSI cache
[  622.534520] ahci 0002:01:00.0: AHCI controller unavailable!
[  623.634176] ata4: failed to resume link (SControl FFFFFFFF)
[  623.634189] ata4: SATA link down (SStatus FFFFFFFF SControl FFFFFFFF)
[  628.714508] ahci 0002:01:00.0: AHCI controller unavailable!
[  629.814495] ata4: failed to resume link (SControl FFFFFFFF)
[  629.814508] ata4: SATA link down (SStatus FFFFFFFF SControl FFFFFFFF)
[  629.814516] ata4: limiting SATA link speed to <unknown>
[  634.874508] ahci 0002:01:00.0: AHCI controller unavailable!
[  635.974495] ata4: failed to resume link (SControl FFFFFFFF)
[  635.974508] ata4: SATA link down (SStatus FFFFFFFF SControl FFFFFFFF)
[  635.974515] ata4.00: disabled
[  635.974524] ahci 0002:01:00.0: AHCI controller unavailable!
[  635.974551] ata4.00: detaching (SCSI 3:0:0:0)
[  635.977932] sd 3:0:0:0: [sdb] Stopping disk
[  635.977954] sd 3:0:0:0: [sdb] Start/Stop Unit failed: Result: hostbyte=DID_BAD_TARGET driverbyte=DRIVER_OK
```
