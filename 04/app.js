document.addEventListener('DOMContentLoaded', init);

function init() {
	const boxElement = document.querySelector('.box');
	const colorEl = document.querySelector('input[name="color"]');
	const opacityEl = document.querySelector('input[name="opacity"]');

	const changeShadow = () => {
		const color = colorEl.value;
		const opacity = opacityEl.value / 100;
		setBoxShadow(boxElement, color, opacity);
	};

	colorEl.addEventListener('input', changeShadow);
	opacityEl.addEventListener('input', changeShadow);

	changeShadow();
}

function setBoxShadow(element, colorInHex, opacity = 1) {
	const colorInRGBA = `rgba(
        ${getChannelColor(colorInHex, 'red')}, 
        ${getChannelColor(colorInHex, 'green')}, 
        ${getChannelColor(colorInHex, 'blue')}, 
        ${opacity}
    )`;

	element.style.boxShadow = `0 0 5px 5px ${colorInRGBA}`;
}

function getChannelColor(colorInHex, channelName) {
	let start;
	switch (channelName) {
		case 'red':
			start = 1;
			break;
		case 'green':
			start = 3;
			break;
		case 'blue':
			start = 5;
			break;
	}

	const channelColorHex = colorInHex.substr(start, 2);
	const channelColorDec = parseInt(channelColorHex, 16);

	return channelColorDec;
}
