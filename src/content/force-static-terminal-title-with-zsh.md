---
tags: [note, command]
title: Force static terminal title with zsh
description: How to stop zsh from changing the terminal title and set a fixed title.
created: 2026-08-09T21:01:07+02:00
---

    precmd_functions=() preexec_functions=()
    print -n "\e]0;Frame\a"


