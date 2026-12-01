---
tags: [note, command, howto, config]
title: Configure GNOME Tracker
description: Commands to configure GNOME Tracker 3. They remove the default indexed directories, reset the index, set ignored files and directories, and add the Syncthing directory to the index.
created: 2022-09-29T00:11:36+02:00
updated: 2026-06-25T18:09:01+02:00
---

```bash
# List all Tracker settings:
gsettings list-recursively | grep -i org.freedesktop.Tracker | sort | uniq

# Remove the regular indexed directories:
cd "$HOME"
for directory in Desktop Documents Downloads Music Pictures Public Templates Videos; do tracker3 index -d "$HOME/$directory"; done

# Verify that there are no tracker index entries (should return no directories):
tracker3 index

# Reset Tracker rss and file indexes:
tracker3 reset -r -s

# Make Tracker additionally ignore .desktop and pub files:
gsettings set org.freedesktop.Tracker3.Miner.Files ignored-files "['*~', '*.o', '*.la', '*.lo', '*.loT', '*.in', '*.csproj', '*.m4', '*.rej', '*.gmo', '*.orig', '*.pc', '*.omf', '*.aux', '*.tmp', '*.vmdk', '*.vm*', '*.nvram', '*.part', '*.rcore', '*.lzo', 'autom4te', 'conftest', 'confstat', 'Makefile', 'SCCS', 'ltmain.sh', 'libtool', 'config.status', 'confdefs.h', 'configure', '#*#', '~$*.doc?', '~$*.dot?', '~$*.xls?', '~$*.xlt?', '~$*.xlam', '~$*.ppt?', '~$*.pot?', '~$*.ppam', '~$*.ppsm', '~$*.ppsx', '~$*.vsd?', '~$*.vss?', '~$*.vst?', 'mimeapps.list', 'mimeinfo.cache', 'gnome-mimeapps.list', 'kde-mimeapps.list', '*.directory', '*.desktop', '*.pub']"

# Make Tracker additionally ignore the contents of .git and .svn directories:
gsettings set org.freedesktop.Tracker3.Miner.Files ignored-directories "['po', 'CVS', 'core-dumps', 'lost+found', '.git', '.hg', '.svn']"

# Make Tracker only ignore the content of directories when they contain these files:
gsettings set org.freedesktop.Tracker3.Miner.Files ignored-directories-with-content "['.trackerignore', '.nomedia']"

# Add Syncthing directory to index, with recursive flag:
tracker3 index -a "$HOME/Syncthing" -r
```
