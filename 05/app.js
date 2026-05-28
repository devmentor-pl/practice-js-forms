document.addEventListener('DOMContentLoaded', init);

function init() {
	const form = document.querySelector('form');
	const messages = document.querySelector('.messages');

	if (!form || !messages) {
		console.warn('Required DOM elements not found');
		return;
	}

	form.noValidate = true;
	form.addEventListener('submit', e => handleSubmit(e, form, messages));
}

function validateForm(field, value) {
	const { label, required, type, pattern } = field;

	if (required && !value) {
		return `Dane w polu ${label} są wymagane.`;
	}

	if (type === 'number' && value && Number.isNaN(Number(value))) {
		return `Dane w polu ${label} muszą być liczbą.`;
	}

	if (pattern && value) {
		const reg = new RegExp(pattern);
		if (!reg.test(value)) {
			return `Dane w polu ${label} zawierają niedozwolone znaki lub nie są zgodne z przyjętym w Polsce wzorcem.`;
		}
	}

	return null;
}

function resetFieldBorder(input) {
	input.style.border = '';
}

function markFieldInvalid(input) {
	input.style.border = '2px solid red';
}

function createMessage(message, messages) {
	const li = document.createElement('li');
	li.classList.add('error');
	li.textContent = message;
	messages.appendChild(li);
}

function handleSubmit(e, form, messages) {
	e.preventDefault();
	messages.innerHTML = '';

	const fields = [
		{ name: 'firstName', label: 'Imię', pattern: '^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż -]+$', required: true },
		{ name: 'lastName', label: 'Nazwisko', pattern: '^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż -]+$', required: true },
		{ name: 'street', label: 'Ulica', required: true },
		{ name: 'houseNumber', label: 'Numer budynku', type: 'number', required: true },
		{ name: 'flatNumber', label: 'Numer mieszkania', type: 'number', required: false },
		{ name: 'zip', label: 'Kod pocztowy', pattern: '[0-9]{2}-[0-9]{3}', required: true },
		{ name: 'city', label: 'Miejscowość', pattern: '^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż -]+$', required: true },
		{ name: 'voivodeship', label: 'Województwo', required: true },
	];

	const errors = [];

	fields.forEach(field => {
		const input = form.elements[field.name];
		const value = input.value.trim();

		resetFieldBorder(input);

		const error = validateForm(field, value);

		if (error) {
			errors.push(error);
			markFieldInvalid(input);
		}
	});

	if (errors.length === 0) {
		alert('Dane zostały wysłane prawidłowo.');

		fields.forEach(field => {
			form[field.name].value = '';
			resetFieldBorder(form[field.name]);
		});
	} else {
		errors.forEach(error => {
			createMessage(error, messages);
		});
	}
}
