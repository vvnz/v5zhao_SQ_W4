// ============================================================
// game.js: Game Logic
// ============================================================
// This file contains all game state and navigation logic for
// Getting Under It. It does not draw anything — drawing is
// handled by the individual scene files.
// Variables defined here are available in sketch.js and all
// scene files because all files share the same global scope.
// ============================================================

// ------------------------------------------------------------
// SCENES
// Each scene is stored as a constant string so we never risk
// a typo when navigating between screens.
// ------------------------------------------------------------
const SCENE_OPENING = "opening";

const SCENE_2A = "2a";
const SCENE_2B = "2b";

const SCENE_3A = "3a";
const SCENE_3B = "3b";
const SCENE_3C = "3c";
const SCENE_3D = "3d";

const SCENE_END_1 = "end1"; // The Abyss           (3a -> keep going)
const SCENE_END_2 = "end2"; // Back to Surface      (3a -> turn back)
const SCENE_END_3 = "end3"; // The Whale            (3b -> swim toward it)
const SCENE_END_4 = "end4"; // Out of Air           (3b -> hold position)
const SCENE_END_5 = "end5"; // The Trench           (3c -> drop through porthole)
const SCENE_END_6 = "end6"; // Lost in the Ship     (3c -> search the wreck)
const SCENE_END_7 = "end7"; // Found the Floor      (3d -> kick down)
const SCENE_END_8 = "end8"; // Wrong Way — Surface  (3d -> follow bubbles)

// ------------------------------------------------------------
// GAME STATE
// currentScene tracks which screen is active.
// img holds all preloaded images, populated in sketch.js.
// ------------------------------------------------------------
let currentScene = SCENE_OPENING;
let img = {};

// ------------------------------------------------------------
// goTo(scene)
// Navigates to a new scene by updating currentScene.
// Called from sketch.js when a button is clicked.
// ------------------------------------------------------------
function goTo(scene) {
  currentScene = scene;
}

// ------------------------------------------------------------
// resetGame()
// Returns the player to the opening scene.
// Called when the player clicks "Try Again" on an ending.
// ------------------------------------------------------------
function resetGame() {
  currentScene = SCENE_OPENING;
}
