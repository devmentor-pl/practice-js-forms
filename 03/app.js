const fileEl = document.querySelector("[type='file']");
const imgList = document.querySelector('.images-list');
const prototype = imgList?.querySelector('.images-list__item--prototype');
imgList.innerHTML = '';

const isValidateFile = file => {
	if (!file) return false;

	if (!file.type.startsWith('image/')) {
		alert('File must be an image');
		return false;
	}

	return true;
};

const clonePrototype = prototype => {
	if (!prototype) return null;

	const clone = prototype.cloneNode(true);
	clone.classList.remove('images-list__item--prototype');

	return {
		clone,
		nameImg: clone.querySelector('.images-list__item-name'),
		sizeImg: clone.querySelector('.images-list__item-size'),
		newImg: clone.querySelector('img'),
	};
};

const formatSize = size => (size / (1024 * 1024)).toFixed(2) + ' MB';

const createImgItem = (file, src, prototype) => {
	const item = clonePrototype(prototype);
	if (!item) return null;

	const { clone, nameImg, sizeImg, newImg } = item;

	nameImg.textContent = file.name;
	sizeImg.textContent = formatSize(file.size);
	newImg.src = src;

	return clone;
};

const showImageFile = e => {
	const files = [...e.target.files];

	files.forEach(file => {
		if (!isValidateFile(file)) return;

		const reader = new FileReader();

		reader.onload = readerEvent => {
			const item = createImgItem(file, readerEvent.target.result, prototype);
			if (item) imgList.appendChild(item);
		};

		reader.readAsDataURL(file);
	});
};

fileEl.addEventListener('change', showImageFile);
