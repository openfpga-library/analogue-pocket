---
layout: post
author: tortuga
title: tortuga.DreamcastVMU - 0.2
date: 2026-12-12
categories: ["Console", "Dreamcast"]
tags: [tortuga.DreamcastVMU]
---
Pocket Dreamcast VMU: the Visual Memory Unit of the Dreamcast.

You need the VMU's firmware: a 64 KiB file, the ROM of the VMU's LC86 chip, as
/Assets/dreamcast/common/vmu_bios.bin
(it is not included)

It opens a Dreamcast game's memory card (its savefile) or runs a VMU game in
.vms format.

How to add games:
1. Open the converter in a browser:
   https://tortugaveloz.github.io/pocket-dreamcast/
   Drop your VMU games' .vms files on it and save to the SD card: it writes
   each game's .json and copies the game. Everything stays on your computer.
   (A Dreamcast game's .chd works too: its .json opens that game's card.)
2. Pick the game's .json in the core's Game slot: the VMU folder holds the
   VMU games, the rest are the Dreamcast games.

