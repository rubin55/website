---
tags: [note, operations]
title: HP-UX processes
description: The ps -ef output of a freshly booted HP-UX system, as a reference of the default processes.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:06+02:00
---

```text
[root@antares /]# ps -ef
     UID   PID  PPID  C    STIME TTY       TIME COMMAND
    root     0     0  0 12:58:10 ?         0:00 swapper
    root     1     0  0 12:58:09 ?         0:00 init
    root     8     0  0 12:58:09 ?         0:00 ioconfigd
    root     9     0  0 12:58:09 ?         0:00 nfsktcpd
    root    10     0  0 12:58:10 ?         0:00 autofskd
    root    11     0  0 12:58:10 ?         0:00 lvmkd
    root    12     0  0 12:58:10 ?         0:00 lvmkd
    root    13     0  0 12:58:10 ?         0:00 lvmkd
    root    14     0  0 12:58:10 ?         0:00 lvmkd
    root    15     0  0 12:58:10 ?         0:00 lvmkd
    root    16     0  0 12:58:10 ?         0:00 lvmkd
    root    17     0  0 12:58:10 ?         0:00 lvmschedd
    root    18     0  0 12:58:10 ?         0:00 ksyncer_daemon
    root    19     0  0 12:58:10 ?         0:00 pagetable_init_daemon
    root    20     0  0 12:58:10 ?         0:00 supsched
    root    21     0  0 12:58:10 ?         0:00 strmem
    root    22     0  0 12:58:10 ?         0:00 strweld
    root    23     0  0 12:58:10 ?         0:00 strfreebd
    root     2     0  0 12:58:10 ?         0:00 vhand
    root     3     0  0 12:58:10 ?         0:00 statdaemon
    root     4     0  0 12:58:10 ?         0:00 unhashdaemon
    root    24     0  0 12:58:10 ?         0:00 progressdaemon
    root    25     0  0 12:58:10 ?         0:00 kmemdaemon
    root    26     0  0 12:58:10 ?         0:00 ttisr
    root    27     0  0 12:58:10 ?         0:00 ipmid
    root    35     0  0 12:58:11 ?         0:00 eventdaemon
    root    36     0  0 12:58:11 ?         0:00 schedcpu
    root    37     0  0 12:58:11 ?         0:00 pagezerod
    root    38     0  0 12:58:11 ?         0:00 cmcd
    root    39     0  0 12:58:11 ?         0:00 kend
    root  1550     1  0 12:59:08 console   0:00 -ksh
    root   614     1  0 12:58:36 ?         0:00 /usr/sbin/syslogd -D
    root  1490     1  2 12:59:06 ?         0:07 vxsvc -r /opt/VRTSob/config/Rege
    root    55     0  0 12:58:12 ?         0:00 vxfsd
    root    57     0  0 12:58:12 ?         0:00 rng
    root   457     1  0 12:58:27 ?         0:00 /usr/sbin/utmpd
    root   812     1  0 12:58:57 ?         0:00 /opt/ssh/sbin/sshd
    root   854     1  0 12:58:57 ?         0:00 /opt/ldapux/bin/ldapclientd
    root   800     1  0 12:58:53 ?         0:00 ./uxwdog -d /var/opt/netscape/sg
    rhds   765     1  0 12:58:50 ?         0:00 ./ns-slapd -D /var/opt/netscape/
    root   801   800  0 12:58:53 ?         0:00 ns-httpd -d /var/opt/netscape/sg
    rhds   802   801  0 12:58:54 ?         0:00 ns-httpd -d /var/opt/netscape/sg
    root  1314     1  0 12:59:02 ?         0:00 /usr/sbin/cron
    root   834     1  0 12:58:57 ?         0:00 /usr/sbin/rpcbind
    root  1350     1  0 12:59:02 ?         0:00 /usr/sbin/swagentd -r
    root  1325     1  0 12:59:02 ?         0:00 /usr/sbin/envd
    root  1622  1550  3 12:59:42 console   0:00 ps -ef
    root  1552     1  0 12:59:08 ?         0:00 /sbin/krsd -i
```
