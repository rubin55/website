---
tags: [note, command, operations]
title: Various ways to list systemd units
description: systemctl commands that list services by state, such as enabled, disabled, active, running, failed and exited.
created: 2023-12-09T21:17:36+01:00
updated: 2026-06-25T16:54:23+02:00
---

List every loaded service that is running, active, or failed in the system:

    # sudo systemctl list-units --type=service --all

List all Disabled services in the system:

    # sudo systemctl list-unit-files --type=service --state=disabled

List all Enabled services in the system:

    # sudo systemctl list-unit-files --type=service --state=enabled

List every loaded service that is active state in the system:

    # sudo systemctl list-units --type=service --state=active

List every loaded service that is running state in the system:

    # sudo systemctl list-units --type=service --state=running

List every loaded service that is failed state in the system:

    # sudo systemctl list-units --type=service --state=failed

List every loaded service that is exited state in the system:

    # sudo systemctl list-units --type=service --state=exited
