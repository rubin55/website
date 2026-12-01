---
tags: [note, command, operations]
title: Elasticsearch on Docker notes
description: A docker run command that starts Elasticsearch with persistent data and a list of indexes that it can create automatically.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:03+02:00
---

```bash
docker run --detach --publish 9200:9200 --publish 9300:9300 --rm --env ES_INDEX_AUTO_CREATE=".kibana*,.logstash*,.management*,.monitoring*,.security*,.triggered_watches*,.watcher-history*,.watches*" --volume elastic-data:/elasticsearch/data --name es raaftech/elasticsearch:latest
```
