export default class Player {
	constructor() {
		this.x = 7;
		this.y = 7;
		this.facing = 0; // 0-3 n-w;
		this.walking = -1; // -1 = no, 0-3 n-w;
		this.lastWalkUpdate = new Date();
		this.tilesPerSecond = 3;
		this.sheetX = 0;
		this.sheetY = 0;
		this.walkingOn = -1;
		this.running = false;
		this.runningMultiplier = 2;
		this.hasEncountered = false;
		this.isBattling = false;
		this.bag = [
			{
			id: 1,
			item_type: "pokeball",
			name: "POKEBALL",
			description: "A tool for catching wild Pokémon.",
			multiplier: 1,
			quantity: 10,
		},
		{
			id: 2,
			item_type: "pokeball",
			name: "GREAT BALL",
			description: "A good Ball with a higher catch rate than a Poké Ball.",
			multiplier: 1.5,
			quantity: 53,
		},
		{
			id: 3,
			item_type: "pokeball",
			name: "ULTRA BALL",
			description: "A better Ball with a higher catch rate than a Great Ball.",
			multiplier: 2,
			quantity: 999,
		}
	];
		this.party = [];
		this.viewingBag = false;
		this.bagSelectionIndex = 0;
	}

	update(grid) {
		const tilesPerSecond = this.running ? this.tilesPerSecond * this.runningMultiplier : this.tilesPerSecond;
		this.walkingOn = grid[this.y][this.x];

		if (this.walking === -1 || new Date() - this.lastWalkUpdate < 1000 / tilesPerSecond) {
			return;
		}

		this.hasEncountered = false;

		this.sheetY = [144, 96, 0, 48][this.facing];

		if ([0, 2].includes(this.walking)) {
			if (this.walking === 0) {
				this.y === 0 ? null : this.y -= 1;
			}
			else {
				this.y === 14 ? null : this.y += 1;
			}
		}

		if ([1, 3].includes(this.walking)) {
			if (this.walking === 1) {
				this.x === 14 ? null : this.x += 1;
			}
			else {
				this.x === 0 ? null : this.x -= 1;
			}
		}

		this.sheetX === 144 ? this.sheetX = 0 : this.sheetX += 48;

		this.lastWalkUpdate = new Date();
	}

	handleMovingState(key) {
		if (!['w', 'a', 's', 'd'].includes(key.toLowerCase())) {
			return;
		}

		this.walking = ['w', 'd', 's', 'a'].indexOf(key.toLowerCase());
		this.facing = ['w', 'd', 's', 'a'].indexOf(key.toLowerCase());
	}

	handleBag(key, encounterHandler) {
		if (key.toLowerCase() === "e") {
			this.viewingBag = !this.viewingBag;
		}

		if (!this.viewingBag) {return;}

		if (!["w","s","backspace","escape","enter"].includes(key.toLowerCase())) {return;}

		if (["backspace","escape"].includes(key.toLowerCase())) {
			this.viewingBag = false;
		}
		
		if (key.toLowerCase() === "w") {
			if (this.bagSelectionIndex !== 0) {
				this.bagSelectionIndex -= 1;
			}
		}

		if (key.toLowerCase() === "s") {
			if (this.bagSelectionIndex !== this.bag.length - 1) {
				this.bagSelectionIndex += 1;
			}
		}

		if (key.toLowerCase() === "enter" && this.isBattling) {
			this.viewingBag = false;
			const pokeball = this.bag[this.bagSelectionIndex];
			this.bag[this.bagSelectionIndex].quantity -= 1;
			encounterHandler.catchTime = new Date();
			encounterHandler.catchMultiplier = pokeball.multiplier;
			const roll = Math.floor(Math.random() * 3) + 1;
			const multipliedRoll = roll * pokeball.multiplier;
			if (multipliedRoll >= 3) {
				encounterHandler.calculatedCaught = true;
			}
			else {
				encounterHandler.calculatedCaught = false;
			}
			if (pokeball.name === "POKEBALL") {
				encounterHandler.pokeballCoordinates = [0,0];
			}
			if (pokeball.name === "GREAT BALL") {
				encounterHandler.pokeballCoordinates = [0,32];
			}
			if (pokeball.name === "ULTRA BALL") {
				encounterHandler.pokeballCoordinates = [96,0];
			}
		}
	}
}
