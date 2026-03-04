const fileEl = document.querySelector("[type='file']");
const imgList = document.querySelector('.images-list');
const prototype = imgList.querySelector('.images-list__item--prototype');
imgList.innerHTML = '';

const showImageFile = e => {
	const files = e.target.files;

	[...files].forEach(file => {
		if (file && file.type.includes('image')) {
			const reader = new FileReader();

			reader.onload = readerEvent => {
				const clone = prototype.cloneNode(true);
				clone.classList.remove('images-list__item--prototype');

				const nameImg = clone.querySelector('.images-list__item-name');
				const sizeImg = clone.querySelector('.images-list__item-size');
				const newImg = clone.querySelector('img');

				nameImg.textContent = file.name;
				sizeImg.textContent = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
				newImg.src = readerEvent.target.result;

				clone.insertBefore(newImg, clone.lastElementChild);
				imgList.appendChild(clone);
			};
			reader.readAsDataURL(file);
		}
	});
};

fileEl.addEventListener('change', showImageFile);
