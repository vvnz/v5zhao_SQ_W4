// ============================================================
// scene_3d.js: Level 3 — The Kelp Forest
// ============================================================

function drawScene3D() {
  drawBg(img.kelp_forest);
  drawOverlay(145);

  drawNarration([
    "The kelp closes in. A frond catches your fin — then another.",
    "You kick free, but now you've lost your sense of direction.",
    "Your bubbles drift. Which way is down?"
  ]);

  drawButton(BTN1_X, BTN_Y, BTN_W, BTN_H,
    "Trust your gut and kick down",
    isMouseOver(BTN1_X, BTN_Y, BTN_W, BTN_H));

  drawButton(BTN2_X, BTN_Y, BTN_W, BTN_H,
    "Follow the bubbles",
    isMouseOver(BTN2_X, BTN_Y, BTN_W, BTN_H));

  drawQuote([
    '"Instinct is just experience',
    'that forgot to explain itself."'
  ]);
}

function handleClick3D() {
  if (isMouseOver(BTN1_X, BTN_Y, BTN_W, BTN_H)) goTo(SCENE_END_7);
  if (isMouseOver(BTN2_X, BTN_Y, BTN_W, BTN_H)) goTo(SCENE_END_8);
}
