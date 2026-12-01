---
tags: [note, command, howto, operations]
title: Kubernetes Helm and sealed secrets
description: How to install the Sealed Secrets controller with Helm, seal a secret with kubeseal, back up the master key and use it again in a new installation.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:07+02:00
---

```bash
# See: https://github.com/bitnami-labs/sealed-secrets

# Add Helm stable repo
helm repo add stable https://kubernetes-charts.storage.googleapis.com
helm repo update

# First instance
helm install first-time stable/sealed-secrets --namespace kube-system
kubectl create secret generic some-secret --dry-run --from-literal=foo=bar -o yaml | kubeseal --controller-name=first-time-sealed-secrets --controller-namespace=kube-system --format yaml > some-secret.yaml
kubectl create -f some-secret.yaml
kubectl get secret some-secret --template={{.data.foo}} | base64 --decode

# Backup master key
kubectl get secret -n kube-system -l sealedsecrets.bitnami.com/sealed-secrets-key -o yaml >master-key.yaml

# Remove first instance, loose stuff hanging around
helm uninstall first-time --namespace kube-system
kubectl delete secret sealed-secrets-keyvcr8x -n kube-system
kubectl delete crd sealedsecrets.bitnami.com

# Second instance (note: new release name, re-using previous master key)
kubectl apply -f master-key.yaml
kubectl annotate secret sealed-secrets-keyvcr8x meta.helm.sh/release-name=second-time -n kube-system
helm install second-time stable/sealed-secrets --namespace kube-system
kubectl create -f some-secret.yaml
kubectl get secret some-secret --template={{.data.foo}} | base64 --decode
```
