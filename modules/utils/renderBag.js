import { canvasSize } from "../constants.js";

export default function renderBag(player) {
    noStroke();
		fill(0);
		background(255);
		textAlign(LEFT);
		textSize(32);
		text("BRENDAN'S BAG",16,32);
		player.bag.map((item, index) => {
			fill(0);
			textAlign(RIGHT);
			if (index === player.bagSelectionIndex) {
				fill(255,0,0);
			}
			text(`${item.name} x${item.quantity}`, canvasSize,64 + (index + 1) * 48);
		})

		fill(255);
		stroke(0);
		strokeWeight(10);
		rect(-10,canvasSize - 256, canvasSize + 20, 256);
		textAlign(LEFT);
		noStroke();
		fill(0);
		const selectedItem = player.bag[player.bagSelectionIndex];
		text(selectedItem.name,16,canvasSize - 208);
		for (let i =0; i <= selectedItem.description.length; i+= 24) {
			text(selectedItem.description.slice(i, i+24), 16, (canvasSize - 144) + 64 *  (i / 24));
		}
}