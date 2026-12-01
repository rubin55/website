---
tags: [note, howto, config]
title: Zoom Linux setup
description: How to install the Zoom tar.gz package on Linux with a desktop file, and register it as the handler for Zoom links.
created: 2022-04-01T11:01:03+02:00
updated: 2026-06-25T18:09:15+02:00
---

Install the tar.gz version somewhere, for example: /opt/zoom/zoom1.

Create zoom.desktop file in ~/.local/share/applications:

```text
[Desktop Entry]
Name=Zoom
Icon=/opt/zoom/archive/zoom.svg
Comment=Zoom Video Conference
Exec=/opt/zoom/zoom1/ZoomLauncher %U
Path=/opt/zoom/zoom1
Terminal=false
Type=Application
Categories=Network;
MimeType=x-scheme-handler/zoommtg;x-scheme-handler/zoomus;x-scheme-handler/tel;x-scheme-handler/callto;x-scheme-handler/zoomphonecall;
X-KDE-Protocols=zoommtg;zoomus;tel;callto;zoomphonecall
```

Then register the scheme handler so links can open through the browser:

```bash
xdg-mime default zoom.desktop x-scheme-handler/zoommtg
```

Verify link handler:

```bash
xdg-mime query default x-scheme-handler/zoommtg
```
