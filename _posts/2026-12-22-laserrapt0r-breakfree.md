---
layout: post
author: laserrapt0r
title: laserrapt0r.Breakfree - 0.1.5
date: 2026-12-22
categories: ["Computer", "BreakFree"]
tags: [laserrapt0r.Breakfree]
---
BreakFree for Analogue Pocket (openfpgaOS app)
==============================================

This package contains NO game data. You need your own copy of the DOS game
BreakFree 1.0 (Software Storm, 1995). It is not affiliated with or endorsed by
Software Storm.

1. Unzip this package to the root of your SD card and merge the folders.
2. Copy two files, unmodified, from your copy of the game to
       Assets/breakfree/common/brkfree.exe
       Assets/breakfree/common/brkfree.mlb
3. Start the core "BreakFree".

Tested files (version 1.0a):
  brkfree.exe   132346 bytes  MD5 7b6419f04a9a66950582247a58ae9d60
  brkfree.mlb  1213466 bytes  MD5 4545c928ecdfa48f9af322652d57bc06
Version 1.2 (which needs a DOS extender, RTM.EXE) does not work.

Controls
  D-pad    move / menu            Start    main menu (Esc)
  A        launch ball / OK       B        fire gun
  L / R    view size              X / Y    help / next help page
  Select   on-screen keyboard (opens by itself when the game asks for text:
           A = type, B = delete, Start = done)

High scores are stored in Saves/.

How it works: the core runs the original program on a small PC emulator
written for this project (80186 to RISC-V translator, VGA, Sound Blaster,
DOS calls). No DOS, BIOS or game code is included.

License: GPL-3.0-or-later, (C) 2026 laserrapt0r. Source code:
  https://github.com/laserrapt0r/openfpga-breakfree

Third-party parts
  os20.rbf_r, loader.bin, os.bin: openfpgaOS, (c) 2026 ThinkElastic, Apache
  License 2.0, https://github.com/openfpgaOS - full texts in
  Cores/laserrapt0r.Breakfree/LICENSE.txt.
  breakfree.elf contains musl libc (MIT), the openfpgaOS SDK runtime
  (Apache-2.0) and libgcc (GPL-3.0-or-later with the GCC Runtime Library
  Exception).

Use of AI: code, tests and documentation were written by Claude (Anthropic)
using Claude Code, directed by laserrapt0r.

