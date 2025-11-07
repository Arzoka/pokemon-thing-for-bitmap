import generateGrid from "./utils/generateGrid.js";
const canvasSize = 720;
const shinyRate = 16;

const tiles = (pixel) => {
  if (Array.isArray(pixel) && pixel.length === 4) {
    if (
      pixel[0] === 255 &&
      pixel[1] === 255 &&
      pixel[2] === 255 &&
      pixel[3] === 255
    ) {
      return "grass";
    }

    if (
      pixel[0] === 0 &&
      pixel[1] === 0 &&
      pixel[2] === 0 &&
      pixel[3] === 255
    ) {
      return "tall_grass_1";
    }

    if (
      pixel[0] === 255 &&
      pixel[1] === 0 &&
      pixel[2] === 0 &&
      pixel[3] === 255
    ) {
      return "flowers";
    }
  }

  return "grass";
};

const grid = generateGrid(canvasSize / 32);

export { canvasSize, tiles, grid, shinyRate };

export const pokemon = fetch("./assets/data/pokemon.json").then((r) =>
  r.json()
);

export const encounters = fetch("./assets/data/encounters.json").then((r) =>
  r.json()
);
