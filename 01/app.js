const form = document.querySelector('form');
const userList = document.querySelector('.users-list');

const getData = e => {
	e.preventDefault();

	if (!userList) return;

	const firstName = form.elements.firstName.value;
	const lastName = form.elements.lastName.value;

	if (!firstName.trim() || !lastName.trim()) {
		alert('Imię i nazwisko nie mogą być puste');
		return;
	}

	const li = document.createElement('li');
	li.classList.add('user-list__person');
	li.textContent = `${firstName} ${lastName}`;

	userList.appendChild(li);

	form.reset();
};

if (!form) {
	console.warn('Form not found');
} else {
	form.addEventListener('submit', getData);
}
