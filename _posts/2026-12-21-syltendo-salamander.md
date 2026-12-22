---
layout: post
author: syltendo
title: syltendo.salamander - 0.1.3
date: 2026-12-21
categories: ["Arcade", "Salamander"]
tags: [syltendo.salamander]
---
Salamander for Analogue Pocket

Konami's Salamander (1986), known as Life Force in some regions,
running on the original GX587 hardware. Two players at once.

A new jtframe core based on the GX400-Friends team's work, built
on Jotego's jtframe framework. Ported to the Pocket by syltendo.

* Five versions: Salamander (version D), Life Force (US) and
  Life Force (Japan) in the main menu; Salamander (version J) and
  Salamander (Tecfri license) under Alternatives
* Build the .rom files from your own MAME sets using the MRA files
  in Assets/salamander/syltendo.salamander, then place the .rom files in Assets/salamander/common
* Shot on B, Missile on A, Shot+Missile on X, Coin on Select,
  Start on Start; Life Force (Japan) also has Power-up on Y
* Turbo Shot+Missile in Core Settings (Off by default): On pulses
  held Shot and Missile about 12 times a second. Power-up is
  never pulsed, and firing with X never activates it, but
  pressing Y while holding X still does
* DIP switches in Core Settings (the game has no Free Play)
* Fast Mode in Core Settings (Off by default): On runs the main CPU
  at 1.75x to reduce slowdown; game speed and music stay stock
* Start Stage (stages shown by name) and Start Loop (1-4)
  in Core Settings: a new game starts at the selected stage
  and loop. Life Force (Japan) shows its own stage names. Start Stage
  and Start Loop are not saved: both reset to 1 every time you
  launch the core
* Player 1 is (Vic Viper / Lord British) in Core Settings:
  Lord British starts you on the player 2 side

Version 0.1.3 (beta)

