---
tags: [note, command, howto, operations, dutch]
title: VMware Horizon Linux setup
description: How to install the VMware Horizon client on Linux, with library links, a desktop file, a URL handler and a hosts alias, and problems I found with a customer VDI. Written partly in Dutch.
created: 2022-01-03T13:23:52+02:00
updated: 2026-12-01T15:36:00+01:00
---

(unpack all Horizon packages in /opt/vmware/horizon)

(make the client libraries available in /usr/lib)

```bash
cd /usr/lib
sudo ln -s /opt/vmware/horizon/lib/libClientSDK.a
sudo ln -s /opt/vmware/horizon/lib/libpcoip_client.so
sudo ln -s /opt/vmware/horizon/lib/pcoip
sudo ln -s /opt/vmware/horizon/lib/vmware
```

(add 'view-localhost' to 127.0.0.1 in /etc/hosts)

```bash
cp /opt/vmware/horizon/share/applications/vmware-view.desktop ~/.local/share/applications
```

(edit the desktop file and make sure the paths to the executable and icon are correct)

```bash
xdg-mime default vmware-view.desktop x-scheme-handler/vmware-view
```

(the above command registers the url scheme vmware-view:// to open with the vmware-view.desktop file)

De VMware view / Horizon app geeft extreem slechte foutmeldingen. Je kunt niet achterhalen of iets door je lokale setup komt of door "iets" aan de kant van de provider

Je kan de VDI openen en bereiken via Firefox op vdi.example.com

Als je de native client installeert, moet je echt alle packages installeren: VMware-Horizon-Client-2106.1-8.3.1-18435609.x64.tar.gz VMware-Horizon-Client-Linux-ClientSDK-2106.1-8.3.1-18435609.x64.tar.gz VMware-Horizon-html5mmr-2106.1-8.3.1-18435609.x64.tar.gz VMware-Horizon-integratedPrinting-2106.1-8.3.1-18435609.x64.tar.gz VMware-Horizon-PCoIP-2106.1-8.3.1-18435609.x64.tar.gz VMware-Horizon-scannerClient-2106.1-8.3.1-18435609.x64.tar.gz VMware-Horizon-serialportClient-2106.1-8.3.1-18435609.x64.tar.gz VMware-Horizon-TeamsOptimization-2106.1-8.3.1-18435609.x64.tar.gz VMware-Horizon-USB-2106.1-8.3.1-18435609.x64.tar.gz VMware-Horizon-USB-sdk-2106.1-8.3.1-18435609.x64.tar.gz

Je moet niet proberen zelf direct vdi.example.com toe te voegen in de VMware View / Horizon client, dat moet via https://vdi.example.com/portal/?includeNativeClientLaunch=true plus de eerder gemelde vmware-view:// url handler registration
