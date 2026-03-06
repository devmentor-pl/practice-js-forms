const form = document.querySelector('form');
const messages = document.querySelector('.messages');
form.noValidate = true;

const validateData = e => {
	e.preventDefault();

	const firstName = form.elements.firstName;
	const lastName = form.elements.lastName;
	const street = form.elements.street;
	const houseNumber = form.elements.houseNumber;
	const flatNumber = form.elements.flatNumber;
	const zip = form.elements.zip;
	const city = form.elements.city;
	const voivodeship = form.elements.voivodeship;

	const textRegex = /^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+(?:[-\s][A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+)*$/;

	messages.innerHTML = '';

	[firstName, lastName, street, houseNumber, flatNumber, zip, city, voivodeship].forEach(input => {
		input.style.border = '';
	});

	const createMessage = textInfo => {
		const li = document.createElement('li');
		li.classList.add('error');
		li.textContent = textInfo;
		messages.appendChild(li);
	};

	const addBorder = input => {
		input.style.border = '2px solid red';
	};

	if (!textRegex.test(firstName.value.trim())) {
		addBorder(firstName);
		createMessage('Wpisz imię.');
	}

	if (!textRegex.test(lastName.value.trim())) {
		addBorder(lastName);
		createMessage('Wpisz nazwisko.');
	}

	if (street.value.trim().length < 3) {
		addBorder(street);
		createMessage(`Wpisz nazwę ulicy.`);
	}

	if (!houseNumber.value) {
		addBorder(houseNumber);
		createMessage(`Wpisz numer budynku.`);
	}

	if (flatNumber.value && isNaN(flatNumber.value)) {
		addBorder(flatNumber);
		createMessage('Numer mieszkania musi być liczbą.');
	}

	if (!zip.checkValidity()) {
		addBorder(zip);
		createMessage(`Wpisz kod pocztowy w formacie 12-345.`);
	}

	if (city.value.trim().length < 3) {
		addBorder(city);
		createMessage(`Wpisz nazwę miejscowości.`);
	}

	if (!voivodeship.value) {
		addBorder(voivodeship);
		createMessage(`Wybierz województwo.`);
	}

	if (!messages.children.length) {
		alert('Dane zostały wysłane prawidłowo.');
		form.reset();
	}
};

form.addEventListener('submit', validateData);
