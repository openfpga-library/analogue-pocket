---
layout: post
author: tortuga
title: tortuga.Dreamcast - 0.1
date: 2026-12-07
categories: ["Console", "Dreamcast"]
tags: [tortuga.Dreamcast]
---
Pocket Dreamcast v0.1: Proof of Concept

How to add games:
1. BIOS and flash: copy your console's boot ROM (2 MB) and flash (128 KB)
   to /Assets/dreamcast/common/ as dc_boot_usa.bin and dc_flash_usa.bin
   (dc_boot_jp.bin / dc_flash_jp.bin and dc_boot_eu.bin / dc_flash_eu.bin
   for the other regions: each game uses the ones of its own region).
2. Game files: open the converter in Chrome or Edge:
   https://tortugaveloz.github.io/pocket-dreamcast/
   Drop your game's .chd on it and save to the SD card: it writes the
   game's .json and its disc files. Everything stays on your computer.
   (A Redump .cue/.bin dump: python3 tools/make_disc_json.py
   --region-bios <game>.cue, from the repository.)
3. Pick the game's .json in the core's Game slot.

Video is forced to 320x240 resolution. Some games run, at half speed and
with sound and graphical issues.

