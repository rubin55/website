---
tags: [note, command, howto, config, operations]
title: After installation steps on Pop!_OS
description: Commands to clean up a new Pop!_OS installation. They remove unused locales, fonts and packages, install development tools, set up GCC alternatives, change GNOME settings and install shell extensions. The note also shows a polkit change that stops the admin password prompt for OpenVPN connections.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:00+02:00
---

```bash
sudo apt update

sudo apt purge cryptsetup-initramfs cryptsetup-bin cryptsetup cryptsetup-run com.github.donadigo.eddy command-not-found command-not-found-data firefox-locale-ar firefox-locale-de firefox-locale-en firefox-locale-es firefox-locale-fr firefox-locale-it firefox-locale-ja firefox-locale-pt firefox-locale-ru firefox-locale-zh-hans firefox-locale-zh-hant fonts-arabeyes fonts-arphic-ukai fonts-arphic-uming fonts-kacst fprintd gnome-getting-started-docs-de gnome-getting-started-docs-es gnome-getting-started-docs-fr gnome-getting-started-docs-it gnome-getting-started-docs-ja gnome-getting-started-docs-pt gnome-getting-started-docs-ru gnome-getting-started-docs-zh-hk gnome-getting-started-docs-zh-tw gnome-online-accounts gnome-online-miners gnome-user-docs-de gnome-user-docs-es gnome-user-docs-fr gnome-user-docs-it gnome-user-docs-ja gnome-user-docs-pt gnome-user-docs-ru gnome-user-docs-zh-hans ibus-chewing ibus-libpinyin ibus-mozc ibus-table ibus-table-cangjie3 ibus-table-cangjie5 ibus-table-quick-classic ibus-table-wubi intel-microcode krb5-locales language-pack-ar language-pack-ar-base language-pack-de language-pack-de-base language-pack-es language-pack-es-base language-pack-fr language-pack-fr-base language-pack-gnome-ar language-pack-gnome-ar-base language-pack-gnome-de language-pack-gnome-de-base language-pack-gnome-es language-pack-gnome-es-base language-pack-gnome-fr language-pack-gnome-fr-base language-pack-gnome-it language-pack-gnome-it-base language-pack-gnome-ja language-pack-gnome-ja-base language-pack-gnome-pt language-pack-gnome-pt-base language-pack-gnome-ru language-pack-gnome-ru-base language-pack-gnome-zh-hans language-pack-gnome-zh-hans-base language-pack-gnome-zh-hant language-pack-gnome-zh-hant-base language-pack-it language-pack-it-base language-pack-ja language-pack-ja-base language-pack-pt language-pack-pt-base language-pack-ru language-pack-ru-base language-pack-zh-hans language-pack-zh-hans-base language-pack-zh-hant language-pack-zh-hant-base mythes-ar mythes-de mythes-de-ch mythes-en-au mythes-en-us mythes-es mythes-fr mythes-it mythes-pt-pt mythes-ru nano printer-driver-all printer-driver-brlaser printer-driver-c2050 printer-driver-c2esp printer-driver-cjet printer-driver-dymo printer-driver-escpr printer-driver-foo2zjs printer-driver-foo2zjs-common printer-driver-fujixerox printer-driver-gutenprint printer-driver-hpcups printer-driver-hpijs printer-driver-m2300w printer-driver-min12xxw printer-driver-pnm2ppa  printer-driver-ptouch printer-driver-pxljr printer-driver-sag-gdi printer-driver-splix tegaki-zinnia-japanese wbrazilian wfrench witalian wngerman wogerman wportuguese wspanish wswiss hunspell-ar hunspell-de-at-frami hunspell-de-ch-frami hunspell-de-de-frami hunspell-en-au hunspell-en-ca hunspell-en-za hunspell-es hunspell-fr hunspell-fr-classical hunspell-it hunspell-pt-br hunspell-pt-pt hunspell-ru hyphen-de hyphen-en-ca hyphen-es hyphen-fr hyphen-it hyphen-pt-br hyphen-pt-pt hyphen-ru libreoffice-help-de libreoffice-help-es libreoffice-help-fr libreoffice-help-it libreoffice-help-ja libreoffice-help-pt libreoffice-help-pt-br libreoffice-help-ru libreoffice-help-zh-cn libreoffice-help-zh-tw libreoffice-l10n-ar libreoffice-l10n-de libreoffice-l10n-en-za libreoffice-l10n-es libreoffice-l10n-fr libreoffice-l10n-it libreoffice-l10n-ja libreoffice-l10n-pt libreoffice-l10n-pt-br libreoffice-l10n-ru libreoffice-l10n-zh-cn libreoffice-l10n-zh-tw xserver-xorg-video-all xserver-xorg-video-ati xserver-xorg-video-fbdev xserver-xorg-video-intel xserver-xorg-video-nouveau xserver-xorg-video-qxl xserver-xorg-video-radeon xserver-xorg-video-vmware geary ubuntu-minimal ubuntu-standard python3-update-manager

sudo rm -rf /usr/share/fonts/truetype/fonts-arabeyes/ /usr/share/fonts/truetype/kacst/

sudo apt full-upgrade

sudo apt-mark manual app-install-data dc gir1.2-gstreamer-1.0 gir1.2-gtksource-4 iucode-tool libxss1 libxvmc1 mscompress python3-gdbm python3-protobuf python3-rfc3339 python3-tz thermald xserver-xorg-video-amdgpu xserver-xorg-video-vesa dnsutils ftp hdparm info iputils-tracepath lshw ltrace python3-distro-info tcpdump telnet time ufw busybox-static irqbalance

sudo apt autoremove

sudo apt install g++-9 gcc-9-base gcc-9 libgcc-9-dev htop powertop powerstat lm-sensors jfsutils ethtool sdparm

sudo update-alternatives --install /usr/bin/gcc gcc /usr/bin/gcc-8 10 --slave /usr/bin/g++ g++ /usr/bin/g++-8 --slave /usr/bin/gcc-ar gcc-ar /usr/bin/gcc-ar-8 --slave /usr/bin/gcc-nm gcc-nm /usr/bin/gcc-nm-8 --slave /usr/bin/gcc-ranlib gcc-ranlib /usr/bin/gcc-ranlib-8 --slave /usr/bin/x86_64-linux-gnu-g++ x86_64-linux-gnu-g++ /usr/bin/x86_64-linux-gnu-g++-8 --slave /usr/bin/x86_64-linux-gnu-gcc x86_64-linux-gnu-gcc /usr/bin/x86_64-linux-gnu-gcc-8 --slave /usr/bin/x86_64-linux-gnu-gcc-ar x86_64-linux-gnu-gcc-ar /usr/bin/x86_64-linux-gnu-gcc-ar-8 --slave /usr/bin/x86_64-linux-gnu-gcc-nm x86_64-linux-gnu-gcc-nm /usr/bin/x86_64-linux-gnu-gcc-nm-8 --slave /usr/bin/x86_64-linux-gnu-gcc-ranlib x86_64-linux-gnu-gcc-ranlib /usr/bin/x86_64-linux-gnu-gcc-ranlib-8

sudo update-alternatives --install /usr/bin/cpp cpp /usr/bin/cpp-8 10 --slave /usr/bin/x86_64-linux-gnu-cpp x86_64-linux-gnu-cpp /usr/bin/x86_64-linux-gnu-cpp-8

sudo update-alternatives --install /usr/bin/gcc gcc /usr/bin/gcc-9 20 --slave /usr/bin/g++ g++ /usr/bin/g++-9 --slave /usr/bin/gcc-ar gcc-ar /usr/bin/gcc-ar-9 --slave /usr/bin/gcc-nm gcc-nm /usr/bin/gcc-nm-9 --slave /usr/bin/gcc-ranlib gcc-ranlib /usr/bin/gcc-ranlib-9 --slave /usr/bin/x86_64-linux-gnu-g++ x86_64-linux-gnu-g++ /usr/bin/x86_64-linux-gnu-g++-9 --slave /usr/bin/x86_64-linux-gnu-gcc x86_64-linux-gnu-gcc /usr/bin/x86_64-linux-gnu-gcc-9 --slave /usr/bin/x86_64-linux-gnu-gcc-ar x86_64-linux-gnu-gcc-ar /usr/bin/x86_64-linux-gnu-gcc-ar-9 --slave /usr/bin/x86_64-linux-gnu-gcc-nm x86_64-linux-gnu-gcc-nm /usr/bin/x86_64-linux-gnu-gcc-nm-9 --slave /usr/bin/x86_64-linux-gnu-gcc-ranlib x86_64-linux-gnu-gcc-ranlib /usr/bin/x86_64-linux-gnu-gcc-ranlib-9

sudo update-alternatives --install /usr/bin/cpp cpp /usr/bin/cpp-9 20 --slave /usr/bin/x86_64-linux-gnu-cpp x86_64-linux-gnu-cpp /usr/bin/x86_64-linux-gnu-cpp-9

sudo update-alternatives --config gcc
sudo update-alternatives --config cpp


# on wayland: gsettings set org.gnome.mutter experimental-features "['scale-monitor-framebuffer']"
gsettings set org.gnome.mutter experimental-features "['x11-randr-fractional-scaling']"
gsettings set org.gnome.desktop.wm.preferences button-layout ':minimize,close'
gsettings set com.system76.hidpi enable false

curl https://extensions.gnome.org/extension-data/transparent-top-barzhanghai.me.v4.shell-extension.zip > transparent-top-bar.shell-extension.zip
mkdir -p ~/.local/share/gnome-shell/extensions/$(unzip -c transparent-top-bar.shell-extension.zip | grep uuid | cut -d \" -f4)
unzip -q transparent-top-bar.shell-extension.zip -d ~/.local/share/gnome-shell/extensions/$(unzip -c transparent-top-bar.shell-extension.zip | grep uuid | cut -d \" -f4)
gnome-shell-extension-tool -e $(unzip -c transparent-top-bar.shell-extension.zip | grep uuid | cut -d \" -f4)

curl https://extensions.gnome.org/extension-data/hidetopbar%40mathieu.bidon.ca.v63.shell-extension.zip > hide-top-bar.zip
mkdir -p ~/.local/share/gnome-shell/extensions/$(unzip -c hide-top-bar.shell-extension.zip | grep uuid | cut -d \" -f4)
unzip -q hide-top-bar.shell-extension.zip -d ~/.local/share/gnome-shell/extensions/$(unzip -c hide-top-bar.shell-extension.zip | grep uuid | cut -d \" -f4)
gnome-shell-extension-tool -e $(unzip -c hide-top-bar.shell-extension.zip | grep uuid | cut -d \" -f4)
```

To disable that super stupid admin password confirm when connecting to openvpn networks:

```text
--- /usr/share/polkit-1/actions/org.freedesktop.NetworkManager.policy.orig	2019-10-25 15:26:23.348260071 +0200
+++ /usr/share/polkit-1/actions/org.freedesktop.NetworkManager.policy	2019-10-25 15:26:45.468557590 +0200
@@ -939,7 +939,7 @@
     <defaults>
       <allow_any>auth_admin_keep</allow_any>
       <allow_inactive>auth_admin_keep</allow_inactive>
-      <allow_active>auth_admin_keep</allow_active>
+      <allow_active>yes</allow_active>
     </defaults>
   </action>
```
