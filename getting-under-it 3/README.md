# Getting Under It — Side Quest

## Concept

A choose-your-own-adventure game themed after *Getting Over It with Bennett Foddy*, but inverted: instead of climbing a mountain in a cauldron, you are a scuba diver trying to reach the bottom of the ocean. The tone, narration style, and philosophical quotes are all inspired by Bennett Foddy's in-game commentary.

The game has 4 levels:
- 1 opening scene with 2 choices
- 2 second-level scenes (one per opening choice)
- 4 third-level scenes (two per second-level scene)
- 8 ending scenes (one for every possible path)

## Setup and Interaction Instructions

To run the sketch locally, open `index.html` in Google Chrome using Live Server.

Read the narration on each screen, then click one of the two choice buttons to advance. Every path leads to a unique ending. Click **Try Again** on any ending screen to return to the start.

**Opening the Chrome Console**

- **Windows:** Press `F12` or `Ctrl + Shift + J`, then click the **Console** tab
- **Mac:** Press `Cmd + Option + J`

## File Structure

```
index.html          — loads all scripts and styles
style.css           — centres the canvas on a black page
jsconfig.json       — editor config
sketch.js           — setup(), draw(), mousePressed(), shared helpers
game.js             — game state (currentScene), goTo(), resetGame()
scene_opening.js    — Level 1
scene_2a.js         — Level 2, fast dive path
scene_2b.js         — Level 2, slow dive path
scene_3a.js         — Level 3, cave
scene_3b.js         — Level 3, open current
scene_3c.js         — Level 3, shipwreck
scene_3d.js         — Level 3, kelp forest
scene_end_1.js      — Ending: The Abyss (triumph)
scene_end_2.js      — Ending: Back to the Surface (failure)
scene_end_3.js      — Ending: The Whale (ambiguous)
scene_end_4.js      — Ending: Out of Air (failure)
scene_end_5.js      — Ending: The Trench (triumph)
scene_end_6.js      — Ending: Lost in the Ship (bittersweet)
scene_end_7.js      — Ending: Found the Floor (triumph)
scene_end_8.js      — Ending: Wrong Way (comedic failure)
```

## Assets

All images are in `assets/images/`. Sources: [add your image sources here].

## References

- *Getting Over It with Bennett Foddy* (2017) — theme and narration style
- p5.js v1.9.4 — https://p5js.org
