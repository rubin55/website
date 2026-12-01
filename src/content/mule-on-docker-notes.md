---
tags: [note, command, operations]
title: Mule on Docker notes
description: A docker run command that starts a Mule runtime container with Anypoint and Nexus settings.
created: 2022-01-03T13:23:52+02:00
updated: 2026-12-01T15:36:00+01:00
---

```bash
docker run --detach --publish 8081:8081 --rm \
  --env ANYPOINT_ORGANISATION="<organisation>" \
  --env ANYPOINT_ENVIRONMENT="Acceptance" \
  --env ANYPOINT_USERNAME="<username>" \
  --env ANYPOINT_PASSWORD="<password>" \
  --env MULE_ENV="acceptance" \
  --env MULE_SECURE_KEY="<secure-key>" \
  --env NEXUS_HOST="http://nexus.example.com:8081/repository/public" \
  --env MAVEN_GROUP_ID="com.example" \
  --env MAVEN_ARTIFACT_ID="example-api" \
  --env MAVEN_ARTIFACT_VERSION="1.0.0" \
  --env PROXY_HOST="proxy.example.com" \
  --env PROXY_PORT=8080 \
  --name mule mule-runtime:4.2.0
```
