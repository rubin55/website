---
tags: [note, command, operations]
title: HP-UX ipfilter
description: How to read the fields in the HP-UX IPFilter ipmon log and how to find the rule that blocked a packet.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:06+02:00
---

```bash
ipmon -o I
```

The fields in this output are as follows:

- Field 1—Time stamp
- Field 2—The interface on which the event occurred
- Field 3—Rule group number: rule number of the rule that acted on the packet
- Field 4—Blocked (b) or Passed (p) packet
- Field 5—Packet origin
- Field 6—Packet destination
- Field 7 and 8—Protocol used
- Field 9—Packet size
- Field 10—Flags set on packet

Run the ipfstat -in command to determine which rule caused the problem.
In this example, you would use this command to look at rule 2 in rule group 0.
