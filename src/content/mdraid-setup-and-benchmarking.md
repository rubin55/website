---
tags: [note, command, howto, operations]
title: MDRAID setup and benchmarking
description: Commands to prepare six SSDs and create mdraid RAID 10, 6 or 5 arrays with a 16k chunk size. It also shows how to make an ext4 file system with the correct stride and stripe width, and how to test IOPS, throughput and latency with fio.
created: 2023-12-01T00:32:06+01:00
updated: 2026-06-25T18:09:09+02:00
---

```bash
# Note: from my testing (and to my surprise, going against most posts on the
#       internet) a 16k chunk-size is fastest for my workload.

# Remove mdraid superblock if any.
for d in sda1 sdb1 sdc1 sdd1 sde1 sdf1; do echo mdadm --zero-superblock /dev/$d; done

# Discard six SATA SSD devices. Note the echo, remove to do this for real.
for d in sda sdb sdc sdd sde sdf; do echo blkdiscard -fsv /dev/$d; done

# Partition the drives, create gpt disklabel, one partition, type 43.
for d in sda sdb sdc sdd sde sdf; do echo sgdisk -n=1:2048:0 -t 1:fd00 /dev/$d; done

# Create a RAID 10 array in far2 layout with a 16k chunk-size, and assume-clean.
mdadm --homehost=any --create --verbose --metadata=1.2 --level=10 --layout=f2 --chunk=16 --raid-devices=6 --assume-clean /dev/md0 /dev/sda1 /dev/sdb1 /dev/sdc1 /dev/sdd1 /dev/sde1 /dev/sdf1

# Create a RAID 6 array with a 16k chunk-size, and assume-clean.
mdadm --homehost=any --create --verbose --metadata=1.2 --level=6 --chunk=16 --raid-devices=6 --assume-clean /dev/md0 /dev/sda1 /dev/sdb1 /dev/sdc1 /dev/sdd1 /dev/sde1 /dev/sdf1

# Create a RAID 5 array with a 16k chunk-size, and assume-clean.
mdadm --homehost=any --create --verbose --metadata=1.2 --level=5 --chunk=16 --raid-devices=6 --assume-clean /dev/md0 /dev/sda1 /dev/sdb1 /dev/sdc1 /dev/sdd1 /dev/sde1 /dev/sdf1

# Create a RAID 0 array with a 16k chunk-size, and assume-clean.
mdadm --homehost=any --create --verbose --metadata=1.2 --level=0 --chunk=16 --raid-devices=6 --assume-clean /dev/md0 /dev/sda1 /dev/sdb1 /dev/sdc1 /dev/sdd1 /dev/sde1 /dev/sdf1

# Save raid config.
mdadm --detail --scan --verbose >> /etc/mdadm.conf

# Create the filesystem, note the chunk-size and block-size derived options.
# Note that we enable casefold.
# stride = chunk size / block size. So: 16/4 means stride = 4.
# stripe width = # of physical *data* disks * stride. So: 6*4 means stripe width = 24.
mkfs.ext4 -v -O casefold -L HOME -b 4096 -E stride=4,stripe-width=24,nodiscard /dev/md0

# Make discard mount option default. Enables continuous trim.
tune2fs -o discard /dev/md0

# Test IOPS sequential read performance:
fio --filename=testfile              --direct=1 --rw=read     --bs=4k   --ioengine=libaio --iodepth=256 --runtime=120 --numjobs=4 --time_based --group_reporting --name=iops-seqro        --eta-newline=1 --readonly

# Test IOPS random read/write performance (file, add both the read IOPS and the write IOPS returned):
fio --filename=testfile --size=500GB --direct=1 --rw=randrw   --bs=4k   --ioengine=libaio --iodepth=256 --runtime=120 --numjobs=4 --time_based --group_reporting --name=iops-randrw       --eta-newline=1

# Test throughput sequential read performance:
fio --filename=testfile              --direct=1 --rw=read     --bs=256k --ioengine=libaio --iodepth=64  --runtime=120 --numjobs=4 --time_based --group_reporting --name=throughput-seqro  --eta-newline=1 --readonly

# Test throughput random read/write performance (file, add both the read MBPs and the write MBPs returned):
fio --filename=testfile --size=500GB --direct=1 --rw=randrw   --bs=64k  --ioengine=libaio --iodepth=64  --runtime=120 --numjobs=4 --time_based --group_reporting --name=throughput-randrw --eta-newline=1

# Test random reads latency:
fio --filename=testfile              --direct=1 --rw=randread --bs=4k   --ioengine=libaio --iodepth=1   --runtime=120 --numjobs=1 --time_based --group_reporting --name=latency-randro    --eta-newline=1 --readonly

# Test random read/write latency:
fio --filename=testfile              --direct=1 --rw=randrw   --bs=4k   --ioengine=libaio --iodepth=1   --runtime=120 --numjobs=1 --time_based --group_reporting --name=latency-randrw    --eta-newline=1
```
