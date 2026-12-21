---
layout: post
author: akoaysigod
title: akoaysigod.Saturn - 0.1.6
date: 2026-12-20
categories: ["Console", "Sega Saturn"]
tags: [akoaysigod.Saturn]
---
Sega Saturn for the Analogue Pocket, version 0.1.6
A port of the Saturn_MiSTer core (github.com/MiSTer-devel/Saturn_MiSTer) by Sergiy Dvodnenko (srg320) and
contributors, trimmed to fit the Pocket's FPGA: digital pads only, no save states, no sleep.

BIOS: put your own Saturn BIOS in Assets/saturn/common, named boot.rom (512 KB).
Games: a .cue with its .bin files, each game's folder in Assets/saturn/common. The game entries (instance JSONs) go
in Assets/saturn/akoaysigod.Saturn; see Assets/saturn/common/HOW_TO_ADD_GAMES.txt. "BIOS (no disc)" boots the BIOS.
Backup RAM (internal, and the backup RAM cartridge) is saved per game.
Region: Auto (the default) takes the disc's region: a Japanese or European disc restarts the core once as it starts.
Another Region in Core Settings overrides it; Reset after changing it.
Players: a second controller on the Dock is player 2. Multitap in Core Settings puts a 6-Player Adaptor on port 2 with
controllers 2 to 4 (players 2 to 4); leave it Off for games that do not support the adaptor.

Known issues
- Some games run slower than on a Saturn, for example Fighters Megamix's fights (30 fps instead of 60) and Doom:
  the Saturn's CPUs wait longer for the Pocket's memory than for their own.

