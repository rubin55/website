---
tags: [note, command, operations]
title: Installing a CA certificate into Windows
description: A certutil command that adds a root CA certificate to the enterprise trust store on Windows.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:06+02:00
---

```bash
certutil -addstore -enterprise -f "Root" <pathtocertificatefile>
```
