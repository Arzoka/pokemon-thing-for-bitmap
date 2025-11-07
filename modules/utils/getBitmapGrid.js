import { tiles } from "../constants.js";

export default function getBitmapGrid(bitmap) {
  bitmap.loadPixels();
  let bitmapGrid = [];
  for (let y = 0; y < bitmap.height; y++) {
    const row = [];
    for (let x = 0; x < bitmap.width; x++) {
      const index = (y * bitmap.width + x) * 4;
      const r = bitmap.pixels[index];
      const g = bitmap.pixels[index + 1];
      const b = bitmap.pixels[index + 2];
      const a = bitmap.pixels[index + 3];
      row.push(tiles([r, g, b, a]));
    }
    bitmapGrid.push(row);
  }

  return bitmapGrid;
}
