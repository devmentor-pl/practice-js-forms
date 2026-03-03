const form = document.querySelector('form');
const userList = document.querySelector('.users-list');

const getData = e => {
	e.preventDefault();

	const firstName = form.elements.firstName.value;
	const lastName = form.elements.lastName.value;

	const li = document.createElement('li');
	li.classList.add('user-list__person');
	li.textContent = `${firstName} ${lastName}`;

	userList.appendChild(li);

	form.reset();
};

form.addEventListener('submit', getData);
