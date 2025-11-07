import { getEncounter } from "../utils/index.js";
import {shinyRate} from "../constants.js";

export default class EncounterHandler {
    constructor() {
        this.caught = false;
        this.pokeballCoordinates = [0,0];
        this.catchMultiplier = 0;
        this.buttonIndex = 0;
        this.isActive = false;
        this.isShiny = false;
        this.encounterPokemon = null;
        this.battleBackground = null;
        this.spriteCoordinates = [0,0];
        this.animationOpacity = 0;
        this.catchTime = new Date();
        this.calculatedCaught = false;
    }

    async getEncounter(walkingOn) {
        const encounter = await getEncounter(walkingOn);
        if (!encounter) { return; }

        this.isActive = true;
        this.encounterPokemon = encounter;
        this.battleBackground = walkingOn;
        const rawRow = (encounter.pokedexNumber - 1) / 25;
        const row = Math.floor(rawRow);
        const column = Math.floor((rawRow - row) * 25);
        this.spriteCoordinates = [column * 64, row * 64];
        this.isShiny = Math.floor(Math.random() * shinyRate) + 1 === shinyRate;
        this.animationOpacity = 0;
    }

    handleBattle(key, player) {
        if (!["a","d","enter"].includes(key.toLowerCase())) {return;}
        if (player.viewingBag || this.catchMultiplier !== 0) {return;}

        if (key.toLowerCase() === "a") {
            if (this.buttonIndex === 0) {return;}

            this.buttonIndex -= 1;
        }

        if (key.toLowerCase() === "d") {
            if (this.buttonIndex === 1) {return;}

            this.buttonIndex +=1;
        }

        if (key.toLowerCase() === "enter") {
            if (this.buttonIndex === 0) {
                this.isActive = false;
            }

            if (this.buttonIndex === 1) {
                player.viewingBag = true;
            }
        }
    }

    checkCatch() {
         if (this.catchMultiplier !== 0) {
            if ( new Date() - this.catchTime > 1500) {
                if (this.caught) {
                    this.caught = false;
                    this.isActive = false;
                    this.catchMultiplier = 0;
                    return;
                }
                this.caught = this.calculatedCaught;
                if (this.calculatedCaught) {
                    this.catchTime = new Date();
                }
                else {
                    this.catchMultiplier = 0;
                }
                
            }
        }
    }
}