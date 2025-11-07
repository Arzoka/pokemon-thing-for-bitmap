import { pokemon } from "../../constants.js";

export default async function getPokeInfo(pokedexNumber) {
    const data = await pokemon;
    return {
        ...data[pokedexNumber - 1],
        pokedexNumber
    }
}