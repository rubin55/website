---
tags: [note, howto, config]
title: Delete history on exit in Chromium on Linux
description: How to use a managed policy file to stop Chrome or Chromium on Linux from saving the browser history.
created: 2023-07-11T12:58:55+02:00
updated: 2026-06-25T18:09:02+02:00
---

1. chose directory
   based on this doc: https://www.chromium.org/administrators/linux-quick-start
   chrome:

   ```bash
   cd /etc/opt/chrome/
   ```

   chromium:

   ```bash
   cd /etc/chromium/
   ```

   however on my ubuntu:

   ```bash
   cd /etc/chromium-browser/
   ```

2.

   ```bash
   mkdir -p policies/managed
   cd policies/managed
   ```

   become su:

   ```bash
   sudo -i
   ```

3. Just edit a new or existing json file (e.g. custom_policy.json)
   and add the key-value pair: `{"SavingBrowserHistoryDisabled" : true}`

   ```bash
   vim custom_policy.json
   ```

   3 Alternatively from the command line:

   ```bash
   [ -f custom_policy.json ] || echo "{}" > custom_policy.json
   jq '.SavingBrowserHistoryDisabled = true' custom_policy.json|sponge custom_policy.json
   ```

4. remove write permission (otherwise it wont' work.)

   ```bash
   chmod -w custom_policy.json
   chmod go-w .
   ```
