---
tags: [note, config]
title: Enabling hardware video decoding on Firefox
description: The about:config flags that enable VA-API hardware video decoding in Firefox, also for VP8/VP9 and WebRTC.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:03+02:00
---

Navigate to about:config in Firefox and set the following flags:

- media.ffmpeg.vaapi.enabled to true.
  Enables the feature.
- media.ffvpx.enabled to false.
  Disables the internal software decoders for VP8/VP9, which currently
  overrule hardware accelerated video.
- media.rdd-vpx.enabled to false.
  Needed due to Firefox trying to put some video decoding in a remote
  video process 54. This currently breaks accelerated VP8/VP9 video
  decoding.
- media.navigator.mediadatadecoder_vpx_enabled to true.
  Enables hardware decoding for WebRTC, which is used on web based
  video conferencing apps.
