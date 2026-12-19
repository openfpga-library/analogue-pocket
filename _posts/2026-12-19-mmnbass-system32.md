---
layout: post
author: mmnbass
title: mmnbass.System32 - 0.4.1
date: 2026-12-19
categories: ["Arcade", "Sega System 32"]
tags: [mmnbass.System32]
---
Sega System 32 for Analogue Pocket, v0.4.1.
One core for nine games. At launch the core asks for a Game file, one per game and region, named by the full title:
  Golden Axe - The Revenge of Death Adder (World, Rev B / US, Rev A / Japan)
  Spider-Man - The Videogame (World / US, Rev A / Japan)
  SegaSonic The Hedgehog (Japan, rev. C / Japan, prototype)
  SegaSonic the Hedgehog (English Restoration / English Restoration, SatAM Robotnik): restored from rev. C,
    original Japanese voice audio retained; based on Ryou's research, SUDDEN DESU:
    https://sudden-desu.net/entry/segasonic-the-hedgehog-stage-select-and-debug-tools/
  Alien3 - The Gun (World / US, Rev A / Japan)
  Super Visual Football - European Sega Cup (Rev A / original), Super Visual Soccer - Sega Cup (US, Rev A)
  The J.League 1994 (Japan, Rev A / Japan)
  Dark Edge (World / Japan)
  Burning Rival (World / Japan)
  Dragon Ball Z - V.R. V.S. (Japan, Rev A)
To change game, load another Game file from the core menu (the core reloads fully) or quit and launch again.

Players: with the Analogue Dock, controllers 1-4 = players 1-4; handheld = player 1 only. Every set starts with its own factory
cabinet and coin settings, as the arcade board shipped. For more players (Golden Axe and Spider-Man up to 4, SegaSonic 3) or
one coin slot per player, change them in the game's own operator menu: core menu > Operator buttons, then R = TEST and
L = SERVICE on controller 1. The settings are saved per set. The SegaSonic prototype has no such
settings and plays with three players as shipped. Details per game: the README.txt in Assets/segas32/common.
Controls: Select = insert coin, Start = start / join, D-pad = move, A = attack, B = jump, X or Y = magic (Golden Axe).
SegaSonic: the D-pad rolls the trackball, A is the button. On the Dock, an analog stick also rolls it, each controller for its
own player: a small push rolls slowly, a full push fast, and the D-pad wins while pressed. A USB mouse or trackball on the
Dock rolls it for player 1, so a game can be played with the mouse alone (left = the button, right = start / join,
middle = insert coin; core menu > Mouse speed, one setting shared with Alien3: Normal is one to one).
Alien3: the D-pad (or a docked analog stick) aims the gun sight, A or Start = trigger (hold to keep firing), B = second
button; a USB mouse on the Dock aims for player 1 (left = trigger, right = second button, middle = insert coin; core menu > Mouse speed).
With a mouse and a controller on the Dock: core menu > Controller 1 + mouse = Shares P1 (default: both control player 1)
or Plays P2 (controller 1 is player 2).
New in v0.4.0: the soccer games, Dark Edge, Burning Rival and Dragon Ball Z (two players; buttons 1-6 = A, B, X, Y, L, R in
the game's order). Operator buttons OFF (default): L and R are game buttons; ON: controller 1's L = SERVICE, R = TEST. The core
menu items Operator: SERVICE / Operator: TEST work in these five games only.
Dock set-up: connect the controllers and the mouse you want before launching the core; the Dock decides which controller is
which player. After changing them, return to the Pocket menu and launch the core again.
Pause: the game pauses while the Pocket menu is open (silent while paused). A button held while the menu is open is ignored
after it closes until you release it.
Saves: one per Game file, written on exit: the game's settings and its high-score table (Spider-Man, SegaSonic rev. C, Alien3;
Dark Edge and Burning Rival too, verified in simulation, not yet observed on hardware).
High scores are kept through a visit to the operator menu (after leaving it, let the game run a few seconds before opening
the Pocket menu or quitting); the game's own clear still clears them.

Updating from v0.3.1 or v0.3.0: install over it. Your ROM files, Game files, saves and core menu settings are kept. For the new
games, add their ROM files (plugin or build_roms.py).
Updating from v0.2.0: install over it. The eight Game files are replaced by new ones with the same names (they now select
their build of the core); your ROM files and saves (each game's settings and high scores) are kept and nothing needs to be rebuilt. The new core menu items start at their defaults. For Alien3, add its ROM files (plugin or build_roms.py).
Updating from v0.1.0: delete the old Game files ga2u.json and spidman.json (or those games are listed twice) and rename your
saves: see the README.txt in Assets/segas32/common.

ROM files (not included): make them from your own MAME sets with the System 32 ROM plugin (pupdate / Pocket Sync) or the ROM
tool build_roms.py from https://github.com/mmnbass/openfpga-System32; both check every ROM part and the finished images; the files
go in Assets/segas32/common/ (see the README.txt there).
Source code (GPL-3.0) and credits: https://github.com/mmnbass/openfpga-System32. Contains no ROM or BIOS images.

