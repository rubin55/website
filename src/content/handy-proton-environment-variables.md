---
tags: [note, list, config]
title: Handy Proton environment variables
description: Environment variables for Proton and Wine that control integer scaling, DXVK, VKD3D raytracing, NVAPI, DLSS and the reported GPU vendor.
created: 2023-12-22T00:02:20+01:00
updated: 2026-06-25T18:09:05+02:00
---

```bash
# Enable integer scaling.
WINE_FULLSCREEN_INTEGER_SCALING=1

# NVIDIA Threaded OpenGL enablement.
# Usually does not lead to improvement.
_GL_THREADED_OPTIMIZATION=1

# Show NVIDIA graphics API visual overlay
__GL_SHOW_GRAPHICS_OSD=1

# Using D9VK for DirectX 9 games.
PROTON_USE_D9VK=1

# Enable DXVK hud screen overlay.
DXVK_HUD=full

# Enable NVIDIA specific tech like DLSS.
PROTON_ENABLE_NVAPI=1

# Support for over-the-air updates in the Proton
# and Wine NVIDIA NGX build.
PROTON_ENABLE_NGX_UPDATER=1

# Enable DirectX raytracing. Can also be nodxr.
VKD3D_CONFIG=dxr11

# Use OpenGL-based wined3d instead of Vulkan-based
# DXVK for d3d11, d3d10, and d3d9.
PROTON_USE_WINED3D=1

# Disable specific DirectX versions.
# Falls back to DirectX 9.
PROTON_NO_D3D11=1
PROTON_NO_D3D10=1

# Force Nvidia GPUs to always be reported as AMD GPUs.
# Or show the gpu as-is (0).
PROTON_HIDE_NVIDIA_GPU=0
```
