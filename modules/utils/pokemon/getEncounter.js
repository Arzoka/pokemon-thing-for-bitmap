import { encounters } from "../../constants.js";
import getPokeInfo from "./getPokeInfo.js";

export default async function getEncounter(walkingOn) {
    const data = await encounters;
    const encounterTile = data.find(obj => obj.id === walkingOn);

    if (!encounterTile) { return };

    if (Math.floor(Math.random() * encounterTile.encounter_rate) + 1 !== encounterTile.encounter_rate) { return; }

    let encounterNumber = Math.floor(Math.random() * 100) + 1;
    let num = 0;
    let encounter;

    encounterTile.encounter_pool.forEach(enc => {
        num += enc[1];
        if (encounterNumber <= num && encounter === undefined) {
           encounter = enc[0];
       }
    });

    return getPokeInfo(encounter);
}