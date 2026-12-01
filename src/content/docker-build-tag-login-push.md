---
tags: [note, command, howto, development, operations]
title: Docker build, tag, login, push
description: How to build a Docker image, tag it with more than one version, log in to a private registry and push the image.
created: 2022-09-09T16:51:51+02:00
updated: 2026-06-25T18:09:03+02:00
---

How to build a container called somecontainer, tagged as latest and v1.0.0 and
how to upload it to an example Docker registry named harbor.example.com, in a
project called foo:

```bash
docker build . -t somecontainer:latest
docker image ls
docker tag somehash somecontainer:v1.0.0
docker image ls
docker tag somehash harbor.example.com/foo/somecontainer:latest
docker tag somehash harbor.example.com/foo/somecontainer:v1.0.0
docker image ls
docker login harbor.example.com
docker push harbor.example.com/foo/somecontainer:latest
docker push harbor.example.com/foo/somecontainer:v1.0.0
```
