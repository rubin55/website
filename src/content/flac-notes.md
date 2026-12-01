---
tags: [note, command]
title: FLAC notes
description: metaflac commands to remove embedded images, padding and cover art tags from FLAC files, and to embed a cover.jpg.
created: 2025-05-15T16:56:49+02:00
updated: 2026-06-25T18:09:04+02:00
---

Remove all image data from flac file, ensure no padding.

```bash
metaflac --remove --block-type=PICTURE,PADDING --dont-use-padding *.flac
```

Remove any COVERART tag, also ensure no padding.

```bash
metaflac --remove-tag=COVERART  --dont-use-padding *.flac
```

Set cover.jpg as embedded cover art within flac file.

```bash
metaflac --import-picture-from=cover.jpg *.flac
```
