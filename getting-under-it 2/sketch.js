// ============================================================
// Getting Under It — sketch.js
// ============================================================

// ------------------------------------------------------------
// ABOUT THIS FILE
// This project is split across multiple JavaScript files:
//
//   sketch.js        — p5.js entry point and shared drawing helpers
//   game.js          — game state: current scene, navigation
//   scene_opening.js — level 1 screen
//   scene_2a/2b.js   — level 2 screens
//   scene_3a–3d.js   — level 3 screens
//   scene_end_1–8.js — ending screens
//
// All files are loaded in index.html in that order.
// Variables and functions defined in one file are available
// in all others because they share the same global scope.
// ------------------------------------------------------------

// ------------------------------------------------------------
// BUTTON LAYOUT
// Shared constants used by drawButton() and isMouseOver()
// across all scene files.
// ------------------------------------------------------------
const BTN_W = 500; // button width
const BTN_H = 80; // button height
const BTN_Y = 340; // y position of the first choice button
// ============================================================
// preload()
// Runs before setup(). Loads all images so they are ready
// before the first frame draws. p5.js will wait here until
// every image has finished loading.
// ============================================================
function preload() {
  img.surface = loadImage("assets/images/surface.jpg");
  img.dive_fast = loadImage("assets/images/dive_fast.jpg");
  img.dive_slow = loadImage("assets/images/dive_slow.jpg");
  img.cave_entrance = loadImage("assets/images/cave_entrance.jpg");
  img.current = loadImage("assets/images/current.jpg");
  img.shipwreck = loadImage("assets/images/shipwreck.jpg");
  img.kelp_forest = loadImage("assets/images/kelp_forest.jpg");
  img.abyss = loadImage("assets/images/abyss.jpg");
  img.surface_fail = loadImage("assets/images/surface_fail.jpg");
  img.whale = loadImage("assets/images/whale.jpg");
  img.trench = loadImage("assets/images/trench.jpg");
  img.shipwreck_interior = loadImage("assets/images/shipwreck_interior.jpg");
  img.ocean_floor = loadImage("assets/images/ocean_floor.jpg");
}

// ============================================================
// setup()
// Runs once after preload() finishes.
// ============================================================
function setup() {
  createCanvas(1600, 800);
  textFont("Georgia");
}

// ============================================================
// draw()
// Runs repeatedly in a loop. Calls the correct scene drawing
// function based on currentScene, which is set in game.js.
// ============================================================
function draw() {
  background(0);

  // Each scene function is defined in its own file.
  // currentScene and the SCENE_ constants are defined in game.js.
  if (currentScene === SCENE_OPENING) drawOpening();
  else if (currentScene === SCENE_2A) drawScene2A();
  else if (currentScene === SCENE_2B) drawScene2B();
  else if (currentScene === SCENE_3A) drawScene3A();
  else if (currentScene === SCENE_3B) drawScene3B();
  else if (currentScene === SCENE_3C) drawScene3C();
  else if (currentScene === SCENE_3D) drawScene3D();
  else if (currentScene === SCENE_END_1) drawEnd1();
  else if (currentScene === SCENE_END_2) drawEnd2();
  else if (currentScene === SCENE_END_3) drawEnd3();
  else if (currentScene === SCENE_END_4) drawEnd4();
  else if (currentScene === SCENE_END_5) drawEnd5();
  else if (currentScene === SCENE_END_6) drawEnd6();
  else if (currentScene === SCENE_END_7) drawEnd7();
  else if (currentScene === SCENE_END_8) drawEnd8();
}

// ============================================================
// mousePressed()
// Called once every time the mouse is clicked.
// Delegates to the correct scene click handler.
// ============================================================
function mousePressed() {
  if (currentScene === SCENE_OPENING) handleClickOpening();
  else if (currentScene === SCENE_2A) handleClick2A();
  else if (currentScene === SCENE_2B) handleClick2B();
  else if (currentScene === SCENE_3A) handleClick3A();
  else if (currentScene === SCENE_3B) handleClick3B();
  else if (currentScene === SCENE_3C) handleClick3C();
  else if (currentScene === SCENE_3D) handleClick3D();
  else if (currentScene === SCENE_END_1) handleClickEnd();
  else if (currentScene === SCENE_END_2) handleClickEnd();
  else if (currentScene === SCENE_END_3) handleClickEnd();
  else if (currentScene === SCENE_END_4) handleClickEnd();
  else if (currentScene === SCENE_END_5) handleClickEnd();
  else if (currentScene === SCENE_END_6) handleClickEnd();
  else if (currentScene === SCENE_END_7) handleClickEnd();
  else if (currentScene === SCENE_END_8) handleClickEnd();
}

// ------------------------------------------------------------
// handleClickEnd()
// All endings share the same click logic — one "Try Again"
// button that calls resetGame() from game.js.
// ------------------------------------------------------------
function handleClickEnd() {
  if (isMouseOver(width / 2, 400, BTN_W, BTN_H)) {
    resetGame();
  }
}

// ============================================================
// SHARED DRAWING HELPERS
// These functions are used by multiple scene files.
// Defined here in sketch.js so they are available everywhere.
// ============================================================

// ------------------------------------------------------------
// drawBg(image)
// Draws a full-canvas background image, scaled to cover.
// Called at the top of every scene draw function.
// ------------------------------------------------------------
function drawBg(bg) {
  // imageMode(CORNER) is the default — top-left is the anchor
  image(bg, 0, 0, width, height);
}

// ------------------------------------------------------------
// drawOverlay(alpha)
// Draws a semi-transparent dark rectangle over the full canvas.
// Placed after drawBg() to darken the image so text is legible.
// alpha — 0 (invisible) to 255 (fully black)
// ------------------------------------------------------------
function drawOverlay(alpha) {
  noStroke();
  fill(0, 0, 0, alpha);
  rect(0, 0, width, height);
}

// ------------------------------------------------------------
// drawNarration(lines)
// Draws 1–3 lines of italic narration text near the top.
// lines — an array of strings, one per line.
// ------------------------------------------------------------
function drawNarration(lines) {
  push();
  fill(210, 210, 230);
  noStroke();
  textAlign(CENTER, TOP);
  textStyle(ITALIC);
  textSize(15);

  let startY = 48;
  let lineH = 26;
  for (let i = 0; i < lines.length; i++) {
    text(lines[i], width / 2, startY + i * lineH);
  }
  pop();
}

// ------------------------------------------------------------
// drawQuote(lines)
// Draws a Foddy-style quote in small text near the bottom.
// lines — an array of strings, one per line.
// Styled differently from narration — smaller, dimmer, centred.
// ------------------------------------------------------------
function drawQuote(lines) {
  push();
  fill(170, 170, 200);
  noStroke();
  textAlign(CENTER, BOTTOM);
  textStyle(ITALIC);
  textSize(13);

  let startY = height - 20 - (lines.length - 1) * 20;
  for (let i = 0; i < lines.length; i++) {
    text(lines[i], width / 2, startY + i * 20);
  }
  pop();
}

// ------------------------------------------------------------
// drawButton(x, y, w, h, label, isHovered)
// Draws a rectangular button with a text label.
// isHovered lightens the button when the mouse is over it.
//
// x, y      — centre position (uses rectMode CENTER internally)
// w, h      — width and height
// label     — text shown inside
// isHovered — pass isMouseOver(...) for the same button
// ------------------------------------------------------------
function drawButton(x, y, w, h, label, isHovered) {
  push();
  rectMode(CENTER);

  fill(isHovered ? color(30, 60, 100, 230) : color(10, 30, 60, 210));
  stroke(isHovered ? color(120, 180, 255) : color(60, 100, 160));
  strokeWeight(1.5);
  rect(x, y, w, h, 6);

  fill(220, 230, 255);
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(NORMAL);
  textSize(15);
  text(label, x, y);

  pop();
}

// ------------------------------------------------------------
// isMouseOver(x, y, w, h)
// Returns true if the mouse is inside a centre-anchored rect.
// ------------------------------------------------------------
function isMouseOver(x, y, w, h) {
  return (
    mouseX > x - w / 2 &&
    mouseX < x + w / 2 &&
    mouseY > y - h / 2 &&
    mouseY < y + h / 2
  );
}
