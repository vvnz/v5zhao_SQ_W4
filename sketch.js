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
// Two buttons sit side by side, centred on the canvas.
// BTN1_X is the left button centre, BTN2_X is the right.
// BTN_Y is the shared row position near the bottom.
// QUOTE_X aligns the quote to the right edge of button 2.
// All values are for a 1600 x 800 canvas.
// ------------------------------------------------------------
const BTN_W = 440; // button width
const BTN_H = 70; // button height
const BTN1_X = 570; // left button centre  (800 - 230)
const BTN2_X = 1030; // right button centre (800 + 230)
const BTN_Y = 550; // shared vertical position for both buttons
const QUOTE_X = 1250; // right edge of button 2 (BTN2_X + BTN_W/2)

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
  bgm.underwater = loadSound("assets/sounds/underwater.mp3");
}

// ============================================================
// setup()
// Runs once after preload() finishes.
// ============================================================
function setup() {
  createCanvas(1600, 800);
  textFont("Georgia");
  bgm.underwater.loop();
}

// ============================================================
// draw()
// Runs repeatedly in a loop. Calls the correct scene drawing
// function based on currentScene, which is set in game.js.
// ============================================================
function draw() {
  background(0);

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
  getAudioContext().resume();

  if (bgm.underwater && !bgm.underwater.isPlaying()) {
    bgm.underwater.loop();
  }

  if (currentScene === SCENE_OPENING) handleClickOpening();
  else if (currentScene === SCENE_2A) handleClick2A();
  else if (currentScene === SCENE_2B) handleClick2B();
  else if (currentScene === SCENE_3A) handleClick3A();
  else if (currentScene === SCENE_3B) handleClick3B();
  else if (currentScene === SCENE_3C) handleClick3C();
  else if (currentScene === SCENE_3D) handleClick3D();
  else handleClickEnd();
}

// ------------------------------------------------------------
// handleClickEnd()
// All endings share the same click logic — one "Try Again"
// button centred on the canvas.
// ------------------------------------------------------------
function handleClickEnd() {
  if (isMouseOver(width / 2, BTN_Y, BTN_W, BTN_H)) {
    resetGame();
  }
}

// ============================================================
// SHARED DRAWING HELPERS
// ============================================================

// ------------------------------------------------------------
// drawBg(bg)
// Draws a full-canvas background image, scaled to cover.
// ------------------------------------------------------------
function drawBg(bg) {
  image(bg, 0, 0, width, height);
}

// ------------------------------------------------------------
// drawOverlay(alpha)
// Semi-transparent dark rectangle for text legibility.
// alpha — 0 (invisible) to 255 (fully black)
// ------------------------------------------------------------
function drawOverlay(alpha) {
  noStroke();
  fill(0, 0, 0, alpha);
  rect(0, 0, width, height);
}

// ------------------------------------------------------------
// drawNarration(lines)
// Large, prominent narration text positioned just above the
// buttons. Not italic — this is the focal point of the scene.
// lines — array of strings, one per line.
// ------------------------------------------------------------
function drawNarration(lines) {
  push();
  fill(255, 255, 255);
  noStroke();
  textAlign(LEFT, BOTTOM);
  textStyle(NORMAL);
  textSize(28);

  // Sit the narration just above the buttons with comfortable padding
  let bottomOfNarration = BTN_Y - BTN_H / 2 - 40;
  let lineH = 44;
  let startY = bottomOfNarration - (lines.length - 1) * lineH;

  // Left-align with the left edge of button 1
  let leftEdge = BTN1_X - BTN_W / 2;

  for (let i = 0; i < lines.length; i++) {
    text(lines[i], leftEdge, startY + i * lineH);
  }
  pop();
}

// ------------------------------------------------------------
// drawQuote(lines)
// Foddy-style italic quote, right-aligned to the right edge
// of button 2, sitting just below the buttons.
// ------------------------------------------------------------
function drawQuote(lines) {
  push();
  fill(180, 190, 220);
  noStroke();
  textAlign(RIGHT, TOP);
  textStyle(ITALIC);
  textSize(18);

  let topOfQuote = BTN_Y + BTN_H / 2 + 20;
  let lineH = 28;

  for (let i = 0; i < lines.length; i++) {
    text(lines[i], QUOTE_X, topOfQuote + i * lineH);
  }
  pop();
}

// ------------------------------------------------------------
// drawButton(x, y, w, h, label, isHovered)
// Draws a rectangular button with a text label.
// x, y — centre position; isHovered changes the colour.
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
  textSize(22);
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
