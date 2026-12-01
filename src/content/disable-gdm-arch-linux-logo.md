---
tags: [note, howto, config]
title: Disable GDM Arch Linux logo
description: How to remove the Arch Linux logo from the GDM login screen with a dconf profile and a database override.
created: 2026-09-24T23:36:18+02:00
---

1. Profile

```bash
sudo tee /etc/dconf/profile/gdm <<'EOF'
user-db:user
system-db:gdm
file-db:/usr/share/gdm/greeter-dconf-defaults
EOF
```

2. Settings

```bash
sudo mkdir -p /etc/dconf/db/gdm.d
sudo tee /etc/dconf/db/gdm.d/01-logo <<'EOF'
[org/gnome/login-screen]
logo=''
EOF
```

3. Compile

```bash
sudo dconf update
```

4. Test

```bash
DCONF_PROFILE=gdm dconf read /org/gnome/login-screen/logo
```

5. Restart

```bash
sudo systemctl restart gdm
```
