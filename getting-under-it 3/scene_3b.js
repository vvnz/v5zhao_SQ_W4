// ============================================================
// scene_3b.js: Level 3 — The Current
// ============================================================

function drawScene3B() {
  drawBg(img.current);
  drawOverlay(155);

  drawNarration([
    "You break through. The pressure builds against your suit.",
    "The water turns dark. Something enormous moves below —",
    "a shadow the size of a building, slow and unhurried."
  ]);

  drawButton(BTN1_X, BTN_Y, BTN_W, BTN_H,
    "Swim toward it",
    isMouseOver(BTN1_X, BTN_Y, BTN_W, BTN_H));

  drawButton(BTN2_X, BTN_Y, BTN_W, BTN_H,
    "Hold position and wait",
    isMouseOver(BTN2_X, BTN_Y, BTN_W, BTN_H));

  drawQuote([
    '"There are things in this world that do not know you exist.',
    'Approach them anyway."'
  ]);
}

function handleClick3B() {
  if (isMouseOver(BTN1_X, BTN_Y, BTN_W, BTN_H)) goTo(SCENE_END_3);
  if (isMouseOver(BTN2_X, BTN_Y, BTN_W, BTN_H)) goTo(SCENE_END_4);
}
