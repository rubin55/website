---
tags: [note, command, howto, operations]
title: After installation steps on RHEL
description: Steps to set up RHEL 8 on a ppc64le workstation. They include notes about harmless dmesg messages, NIC teaming with nmcli, extra repositories, packages to add or remove, services to disable, and how to remove unused DNF modules.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:00+02:00
---

```bash
# dmesg: IMC PMU (null) Register failed
# harmless, see: https://lkml.org/lkml/2019/6/20/1117

# dmesg: vio: uevent: failed to send synthetic uevent
# harmless, see: https://bugs.launchpad.net/ubuntu/+source/linux/+bug/1827162

# add net.ifnames=0 to /etc/default/grub, /boot/grub/grubenv
# remove rhgb from /etc/default/grub, /boot/grub/grubenv

nmcli connection delete enP4p1s0f0
nmcli connection delete enP4p1s0f1
nmcli connection delete enP4p1s0f2

nmcli connection add type team ifname bond0

nmcli con add type ethernet con-name team-port0 ifname eth0 master bond0
nmcli con add type ethernet con-name team-port1 ifname eth1 master bond0
nmcli con add type ethernet con-name team-port2 ifname eth2 master bond0

teamdctl bond0 state

subscription-manager repos --enable=rhel-8-for-ppc64le-appstream-debug-rpms --enable=rhel-8-for-ppc64le-appstream-source-rpms --enable=rhel-8-for-ppc64le-baseos-debug-rpms --enable=rhel-8-for-ppc64le-baseos-source-rpms --enable=rhel-8-for-ppc64le-supplementary-debug-rpms --enable=rhel-8-for-ppc64le-supplementary-rpms --enable=rhel-8-for-ppc64le-supplementary-source-rpms

subscription-manager repos --enable=codeready-builder-for-rhel-8-ppc64le-rpms --enable=codeready-builder-for-rhel-8-ppc64le-source-rpms --enable=codeready-builder-for-rhel-8-ppc64le-debug-rpms

dnf remove evolution evolution-ews evolution-ews-langpacks evolution-help evolution-langpacks

dnf install bison flex clang-devel clang-tools-extra boost-devel libomp-devel

dnf install emacs-nox

dnf remove google-noto-emoji-color-fonts google-noto-emoji-fonts

dnf remove cockpit cockpit-bridge cockpit-packagekit cockpit-storaged cockpit-system cockpit-ws subscription-manager-cockpit

dnf remove fprintd fprintd-pam

dnf remove gtkspell

dnf remove libertas-usb8388-firmware iwl*-firmware

rpm -e rhythmbox

dnf install rpm-build rpm-sign elfutils-devel

rpm -e tpm2-tss tpm2-tss-devel

systemctl set-default graphical.target

dnf install samba-client nmap tmux

dnf remove google-noto-cjk-fonts-common google-noto-sans-cjk-ttc-fonts google-noto-sans-lisu-fonts google-noto-sans-mandaic-fonts google-noto-sans-meetei-mayek-fonts google-noto-sans-sinhala-fonts google-noto-sans-tagalog-fonts google-noto-sans-tai-tham-fonts google-noto-sans-tai-viet-fonts google-noto-serif-cjk-ttc-fonts jomolhari-fonts  khmeros-base-fonts khmeros-fonts-common lohit-* paktype-naskh-basic-fonts sil-* smc-meera-fonts smc-fonts-common thai-scalable-fonts-common thai-scalable-waree-fonts

dnf install perl-CPAN
dnf install rpm-sign
dnf install bison flex
dnf install lcms2 lcms2-devel
dnf install unixODBC unixODBC-devel
dnf install icu
dnf install --skip-broken `rpm -qa --qf "%{NAME}-devel\n"`
dnf install gdb
dnf install valgrind
dnf install libwmf-devel libwmf

systemctl disable kdump
systemctl disable avahi-daemon
systemctl disable bluetooth
systemctl disable ModemManager
systemctl disable lvm2-monitor
systemctl disable mdmonitor
systemctl disable multipathd
systemctl disable sssd
systemctl disable vdo
systemctl disable lvm2-lvmpolld
systemctl disable lvm2-lvmpolld.socket
systemctl disable multipathd.socket
systemctl disable spice-vdagentd.socket
systemctl disable libstoragemgmt
systemctl disable sssd-kcm.socket
```

Go to Gnome settings, Search, Click settings button, Search Locations, go to Bookmarks Tab, enable "Syncthing" folder so all your files are indexed by tracker.

Remove all packages installed by module virt, and disable module:

```bash
dnf module info virt | grep module+el8 | sed 's/.*: //g;s/\n/ /g' | xargs yum list installed
dnf remove qemu-guest-agent
dnf module disable virt
```

Remove all packages installed by module satellite-5-client, and disable module:

```bash
dnf module info satellite-5-client | grep module+el8 | sed 's/.*: //g;s/\n/ /g' | xargs yum list installed
dnf remove dnf-plugin-spacewalk.noarch python3-dnf-plugin-spacewalk.noarch python3-rhn-client-tools.ppc64le python3-rhn-check.ppc64le python3-rhn-setup.ppc64le python3-rhnlib.noarch rhn-check.ppc64le rhn-client-tools.ppc64le rhn-setup.ppc64le rhnlib.noarch rhnsd.ppc64le
dnf module disable satellite-5-client
```

Remove all packages installed by module subversion, and disable module:

```bash
dnf module info subversion | grep module+el8 | sed 's/.*: //g;s/\n/ /g' | xargs yum list installed
dnf remove libserf.ppc64le subversion.ppc64le subversion-devel.ppc64le subversion-libs.ppc64le utf8proc.ppc64le
dnf module disable subversion
```

Remove all packages installed by module javapackages-runtime, and disable module:

```bash
dnf module info javapackages-runtime | grep module+el8 | sed 's/.*: //g;s/\n/ /g' | xargs yum list installed
dnf module disable javapackages-runtime
```

Install additionall modules and enable modules:

```bash
dnf install @container-tools @llvm-toolset @python36 @go-toolset @rust-toolset @ruby @nodejs

dnf install rustfmt rust rust-analysis rust-std-static rust-toolset rust-src rls cargo clippy

# List enabled modules
dnf module list --enabled

dnf install --skip-broken `rpm -qa --qf "%{NAME}-devel\n"`

gsettings set org.gnome.desktop.app-folders folder-children "['Utilities']"
#dconf write /org/gnome/terminal/legacy/profiles:/:<id>/allow-bold false
```
