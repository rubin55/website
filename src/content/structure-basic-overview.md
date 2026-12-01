---
tags: [note, idea, development]
title: Structure basic overview
description: A basic overview of the data model of Structure, with its libraries of reusable items, extras, commands, configurations and templates, and how they come together.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:13+02:00
---

ABSTRACT REUSABLES (library of stuff to use, legobox)
- library of computersystems
- library of embeddedsystems
- library of consoledevices
- library of graphicsdevices
- library of memorymodules
- library of networkdevices
- library of processingunits
- library of operatingsystems
- library of interpreters
- library of services
- library of hypervisors
- library of textualaccessors
- library of graphicalaccessors

EXTRAS (your people, orgs, groups, etc)
- library of persons
- library of organizations
- library of locations
- library of groups

COMMANDS
are loosely associated with configurations,
does state, start, stop, etc
logs everything

CONFIGURATIONS (instance data)
configured*

TEMPLATES ([pre-filled-in-configurations])
templated*

COMES TOGETHER IN (what we actually interact with, where we find stuff)
- configuration
  - adds identities
  - can be put in groups
  - commands run against this
  - can be associated with persons, organisations, locations
  - associates abstract reusables, adds configurations, optionally using templates
