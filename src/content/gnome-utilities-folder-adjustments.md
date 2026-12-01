---
tags: [note, command, config, fix]
title: Gnome utilities folder adjustments
description: gsettings commands that create the Utilities app folder in GNOME and give it the correct name.
created: 2026-07-13T21:34:46+02:00
---

    gsettings set org.gnome.desktop.app-folders folder-children "['Utilities']"
    gsettings set org.gnome.desktop.app-folders.folder:/org/gnome/desktop/app-folders/folders/Utilities/ name 'Utilities'




