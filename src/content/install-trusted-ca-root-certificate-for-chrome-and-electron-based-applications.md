---
tags: [note, command, howto, fix, operations, dutch]
title: Install trusted CA root certificate for Chrome and Electron based applications
description: How to add the CA of an SSL intercepting proxy to the NSS database, so Chromium and Electron apps such as VS Code trust it. Written in Dutch.
created: 2023-12-18T17:15:29+01:00
updated: 2026-12-01T15:36:00+01:00
---

Ik merkte vandaag dat chromium en electron based tools ook struikelen over ssl-terminating proxy, waaronder dus ook VSCode. Blijkt dat chromium/electron ~/.pki/nssdb als cert-store (kunnen) gebruiken. Als je wilt dat chromium/electron tools de MITM proxy served CA als trusted zien, kun je het cert daarin installeren:

```bash
certutil -d sql:$HOME/.pki/nssdb -A -t "CT,c,c" -n "Corporate Root CA" -i /etc/ssl/certs/corporate-root-ca.pem
```
