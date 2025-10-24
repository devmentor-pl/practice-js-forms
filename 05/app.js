document.addEventListener('DOMContentLoaded', init);

function init() {
	const form = document.querySelector('form');
	const fields = [
		{ name: 'firstName', required: true },
		{ name: 'lastName', required: true },
		{ name: 'street', required: true },
		{ name: 'houseNumber', required: true, type: 'number' },
		{ name: 'flatNumber', required: false, type: 'number' },
		{ name: 'zip', required: true, pattern: '[0-9]{2}-[0-9]{3}' },
		{ name: 'city', required: true },
		{ name: 'voivodeship', required: true },
	];

	form.addEventListener('submit', (e) => validate(e, fields));
	form.noValidate = true;
}

function validate(e, fields) {
	e.preventDefault();
	const errors = [];

	fields.forEach((field) => {
		const value = e.target[field.name].value;
		const label = e.target[field.name].labels[0].firstChild.textContent;

		if (field.required && !isNotEmpty(value)) {
			errors.push(label + ' jest puste');
		} else if (field.pattern) {
			!checkPattern(field.pattern, value) &&
				errors.push(label + ' ma niewłaściwy format');
		}
	});

	if (errors.length > 0) {
		alert('Formularz zawiera błędy:\n' + errors.join('\n'));
	} else {
		alert('Ok, dane wysłane');
		e.target.reset();
	}
}

function isNotEmpty(string = null) {
	if (string === null || string.trim() === '') {
		return false;
	}
	return true;
}

function checkPattern(pattern, val) {
	const regex = new RegExp(pattern);
	return regex.test(val);
}
