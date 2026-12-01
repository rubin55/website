---
tags: [note, scribble, development]
title: OSSRH archetype refresh
description: An explanation of why a new Maven archetype is not immediately available through mvn archetype:generate. Maven Central updates the archetype catalog only once a week.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:10+02:00
---

With regards to when Maven archetypes become available via mvn archetype:generate:
You're not doing anything wrong. The archetype-catalog, which is what Maven uses to fulfill the archetype:generate goal is only updated once a week (either late Sunday or Saturday night). This has been the way it's worked on Maven Central for as long as I remember.
