---
layout: post
author: GuardianSoul
title: GuardianSoul.NintendoDS - 0.5.6
date: 2026-12-17
categories: ["Handheld", "Nintendo DS"]
tags: [GuardianSoul.NintendoDS]
---
Nintendo DS core for Analogue Pocket by GuardianSoul.

You need your own DS BIOS and firmware (bios9.bin, bios7.bin and firmware.bin) and your own .nds games, all in Assets/nds/common. Games start directly, without the DS menu.

Saves go to Saves/nds/common about a second after the game saves, and again when you quit through the Pocket menu.

SELECT + L or R changes the screen layout: both screens, top only or bottom only. SELECT + L + R goes back to both screens.

Screen Mode in Core Settings adds the gap between the screens, Picture in Picture, or a rotated picture. In Picture in Picture, SELECT + L or R moves the small screen to another corner, and SELECT + L + R hides it or brings it back.

SELECT + A, B, X or Y turns touch mode on or off. In touch mode the D-Pad moves the cursor and A touches. The other buttons can touch too, or draw a circle, a swipe or a rub: see Touch in Core Settings.

Touch: Mark Points gives each touch button its own fixed spot. Turn it on and close the menu, then move the cursor and press the button to mark its spot, or START to skip it. Turn it off to remove the spots.

Setup, controls and source: https://github.com/GuardianSoul/openfpga-NintendoDS. The core is GPL-3.0-or-later; see the licenses folder.

