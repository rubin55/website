---
tags: [note, command, operations]
title: Kubernetes obtain secrets and tokens
description: kubectl commands that get the cluster CA certificate and the service account token for a GitLab admin account.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:08+02:00
---

```bash
# ms-windows-store://pdp/?ProductId=9n4wgh0z6vhq
kubectl apply -f gitlab-admin.yml
kubectl config view --raw -o=jsonpath='{.clusters[0].cluster.certificate-authority-data}' | base64 --decode
export SECRET=$(kubectl -n kube-system get secret | grep gitlab-admin | awk '{print $1}')
export TOKEN=$(kubectl -n kube-system get secret $SECRET -o jsonpath='{.data.token}' | base64 --decode)
```
