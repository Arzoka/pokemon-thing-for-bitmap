import { canvasSize } from "../constants.js";

export default function renderBattle(encounterHandler, sprites) {
    const rgba = encounterHandler.animationOpacity;
		if (rgba !== 255) {
			encounterHandler.animationOpacity += 255 / 60;
			tint(rgba,rgba,rgba,rgba);
		}

		image(sprites.battlebackgroundsprites, 0,212,760,336, 2, 22, 240, 112);
		if (encounterHandler.catchMultiplier === 0) {
				image(encounterHandler.isShiny ? sprites.pokemonsprites.shiny.front : sprites.pokemonsprites.normal.front, canvasSize / 1.5,280,160,160,encounterHandler.spriteCoordinates[0], encounterHandler.spriteCoordinates[1], 64,64);
		}
		else {
			encounterHandler.checkCatch();
			if (encounterHandler.caught) {
				tint(0,0,0,220);
			}
			image(sprites.pokeballsprites, canvasSize / 1.4,340,64,64,encounterHandler.pokeballCoordinates[0], encounterHandler.pokeballCoordinates[1], 32,32);
		}
		tint(255);
		fill(rgba);
		textAlign(LEFT);
		text(encounterHandler.encounterPokemon.name, window.outerWidth - canvasSize * 2, 200);
		rect(-10,canvasSize - 168, canvasSize + 20, 168);
		fill(0);
		textSize(32);
		textAlign(LEFT);
		if (encounterHandler.buttonIndex === 0) {
			fill(255,0,0);
		}
		if (encounterHandler.caught) {
			fill(0);
			text(`${encounterHandler.encounterPokemon.name} was caught!`, 16,canvasSize - 104);

			return;
		}
		text("run", 16,canvasSize - 104);
		fill(0);
		textAlign(RIGHT);
		if (encounterHandler.buttonIndex === 1) {
			fill(255,0,0);
		}
		text("bag", canvasSize - 16,canvasSize - 104);
		fill(0);
}