export default function loadSprites(variables) {
	variables.tileset = loadImage('assets/sprites/tile-sprites.png');
	variables.playersheet = loadImage('assets/sprites/player-sprites.png');
	variables.pokeballsprites = loadImage('assets/sprites/pokeball-sprites.png');
	variables.bitmap = loadImage('assets/bitmap.png')
	variables.pokemonsprites = {
		normal: {
			front: loadImage('assets/sprites/pokemon-sprites.png'), back: loadImage('assets/sprites/pokemon-sprites-back.png'),
		}, shiny: {
			front: loadImage('assets/sprites/pokemon-sprites-shiny.png'),
			back: loadImage('assets/sprites/pokemon-sprites-back-shiny.png'),
		},
	};
	variables.battlebackgroundsprites = loadImage('assets/sprites/battle-background-sprites.png');

	return variables;
};
