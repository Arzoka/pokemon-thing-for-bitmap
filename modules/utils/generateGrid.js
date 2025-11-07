export default function generateGrid(size, availableTiles = [0, 1]) {
	const grid = [];

	for (let i = 0; i < size; i++) {
		grid.push([]);
		for (let j = 0; j < size; j++) {
			grid[i].push(availableTiles[Math.floor(Math.random() * availableTiles.length)]);
		}
	}

	return grid;
}
