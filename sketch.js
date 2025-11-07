import {
  canvasSize,
  drawTerrain,
  handleKeys,
  loadSprites,
  Player,
  EncounterHandler,
  renderBag,
  renderBattle,
} from "./modules/index.js";
import getBitmapGrid from "./modules/utils/getBitmapGrid.js";

const player = new Player();
const encounterHandler = new EncounterHandler();
let font;
let sprites = {
  tileset: {},
  playersheet: {},
  pokemonsprites: {},
  battlebackgroundsprites: {},
  pokeballsprites: {},
  bitmap: {},
};
let keysHeldDown = [];
let bitmapGrid = [];

function preload() {
  sprites = loadSprites(sprites);
  font = loadFont("assets/fonts/pokemon-classic.ttf");
}

function keyPressed() {
  keysHeldDown.push(key.toLowerCase());
  player.handleMovingState(key);
  player.handleBag(key, encounterHandler);
  encounterHandler.handleBattle(key, player);
}

function setup() {
  createCanvas(canvasSize, canvasSize);
  noStroke();
  bitmapGrid = getBitmapGrid(sprites.bitmap);
}

function draw() {
  clear();
  background(0);
  textFont(font);
  handleKeys(player, keysHeldDown);

  if (player.viewingBag) {
    renderBag(player);
    return;
  }

  if (encounterHandler.isActive) {
    player.isBattling = true;
    renderBattle(encounterHandler, sprites);
    return;
  }

  tint(255);
  player.isBattling = false;
  player.update(bitmapGrid);
  drawTerrain(sprites.tileset, bitmapGrid); // grid
  image(
    sprites.playersheet,
    player.x * 47.5,
    player.y * 47.5 - 23.75,
    47.5,
    71.25,
    player.sheetX + 8,
    player.sheetY,
    32,
    48
  ); // player

  if (!player.hasEncountered) {
    player.hasEncountered = true;
    encounterHandler.getEncounter(player.walkingOn);
  }
}

// Blijkbaar nodig omdat p5 problemen heb met type="module" bron: https://forum.processing.org/two/discussion/24662/script-type-module-draw-and-setup-not-working.html
window.setup = setup;
window.preload = preload;
window.draw = draw;
window.keyPressed = keyPressed;
window.keyReleased = () =>
  (keysHeldDown = keysHeldDown.filter((k) => k !== key.toLowerCase()));
