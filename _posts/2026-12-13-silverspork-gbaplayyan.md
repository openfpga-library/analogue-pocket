---
layout: post
author: silverspork
title: silverspork.GBAPlayYan - 1.2.0-ag1
date: 2026-12-13
categories: ["Media", "Game Boy Advance Play-Yan"]
tags: [silverspork.GBAPlayYan]
---
Play-Yan / Play-Yan Micro openFPGA Core (v1.2.0-ag1)

Put media files (and optional play_yanmicro.ini) in a folder and run:
  python3 Tools/PlayYan/make_playyan_media.py <media_folder> Assets/gba_playyan/common/playyan_media.pym

Place Play-Yan (Japan).gba and/or Play-Yan Micro (Japan).gba under:
  Assets/gba_playyan/common/

Optional: place gba_bios.bin under Assets/gba_playyan/common/gba_bios.bin.
No playan.fup or play_yanmicro.fup is required.

Features:
- Both Play-Yan (ZMAJ) and Play-Yan Micro (ZMBJ) ROMs supported (safe in-core ROM swapping)
- Persistent deferred Virtual SD (.pym) up to 4 GiB
- MP3/audio playback with ID3 title/artist/duration, 1 Hz progress bar & elapsed time,
  288 KiB circular audio ring buffer (no song length cap), pause/resume, and FF/REW scrubbing
- 240x160 video playback with synchronized 8,192 Hz stereo soundtrack, SAR-aware
  aspect ratio scaling, fast 0x700 startup, 60x40 browser thumbnails & preview,
  FF/REW/jump scrubbing, paused single-frame advance, and audio-synced resume
- Play-Yan Micro play_yanmicro.ini key file support (Design, StartMode, etc.)

