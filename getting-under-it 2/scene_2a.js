// ============================================================
// scene_2a.js: Level 2 — Fast Dive Path
// ============================================================
// Reached from the opening by choosing to dive fast.
// Branches into the cave (3a) or the open current (3b).
// ============================================================

function drawScene2A() {
  drawBg(img.dive_fast);
  drawOverlay(160);

  drawNarration([
    "You plunge past the sunlight zone. Your tank hisses with effort.",
    "A strong current pulls you sideways.",
    "To the left: a cave entrance. Ahead: open water.",
  ]);

  drawButton(
    290,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Enter the cave",
    isMouseOver(290, BTN_Y, BTN_W, BTN_H),
  );
  drawButton(
    810,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Push through the current",
    isMouseOver(810, BTN_Y, BTN_W, BTN_H),
  );

  drawQuote([
    '"Speed is a convincing substitute for direction.',
    "Until it isn't.\"",
  ]);
}

function handleClick2A() {
  if (isMouseOver(width / 2, BTN1_Y, BTN_W, BTN_H)) {
    goTo(SCENE_3A);
  }
  if (isMouseOver(width / 2, BTN2_Y, BTN_W, BTN_H)) {
    goTo(SCENE_3B);
  }
}
