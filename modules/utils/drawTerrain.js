export default function drawTerrain(tileset, bitmapgrid) {
	bitmapgrid.forEach((tiles, row) => {
		const y = row * 47.5;

		tiles.forEach((tile, col) => {
			const x = col * 47.5;

			switch (tile) {
				case 'tall_grass_1':
					image(tileset, x, y, 47.5, 47.5, 0, 0, 32, 32);
					image(tileset, x, y, 47.5, 47.5, 0, 128, 32, 32);
					break;

				case 'grass':
					image(tileset, x, y, 47.5, 47.5, 0, 0, 32, 32);
					break;
				case 'flowers':
					image(tileset, x, y, 47.5, 47.5, 0, 0, 32, 32);
					image(tileset, x, y, 47.5, 47.5, 96, 64, 32, 32);
					break;
			}
		});
	});
}
