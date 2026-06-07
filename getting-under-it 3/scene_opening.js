// ============================================================
// scene_opening.js: Opening Scene (Level 1)
// ============================================================

function drawOpening() {
  drawBg(img.surface);
  drawOverlay(130);

  // Title — large, dark, lower on the canvas
  push();
  fill(255);
  noStroke();
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(90);
  text("Getting Under It", BTN1_X - BTN_W / 2, 200);
  pop();

  drawNarration([
    "You hang at the surface. The ocean floor is somewhere far below.",
    "No one is coming to help you. The depth is the only destination.",
    "How do you descend?",
  ]);

  drawButton(
    BTN1_X,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Dive fast — burn your air",
    isMouseOver(BTN1_X, BTN_Y, BTN_W, BTN_H),
  );

  drawButton(
    BTN2_X,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Descend slowly — conserve oxygen",
    isMouseOver(BTN2_X, BTN_Y, BTN_W, BTN_H),
  );

  drawQuote([
    "\"The ocean doesn't care about your urgency.",
    'It has been here longer than ambition."',
  ]);
}

function handleClickOpening() {
  if (isMouseOver(BTN1_X, BTN_Y, BTN_W, BTN_H)) goTo(SCENE_2A);
  if (isMouseOver(BTN2_X, BTN_Y, BTN_W, BTN_H)) goTo(SCENE_2B);
}
