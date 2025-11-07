export default function handleKeys(player, keysHeldDown) {
	let moving = false;

	player.running = keysHeldDown.includes('shift');

	['w', 'a', 's', 'd'].forEach(pressedKey => {
		if (keysHeldDown.includes(pressedKey)) {
			moving = true;
		}
	});

	if (!moving) {
		player.walking = -1;
	}
}
