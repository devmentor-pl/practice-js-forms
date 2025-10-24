const form = document.querySelector('form');
const fields = [
	{ name: 'login', required: true, type: 'email' },
	{ name: 'pass1', required: true, type: 'password' },
	{ name: 'pass2', required: true, type: 'password' },
	{ name: 'accept', required: true, type: 'checkbox' },
	{ name: 'login', required: true, type: 'email' },
];

form.addEventListener('submit', submitHandler);

function submitHandler(e) {
	e.preventDefault();
	const correct = validate(fields, form);

	setResetLabels(correct, fields, form);

	if (correct === null) {
		console.log('Done');
	}
}

function validate(fields, form) {
	const errors = [];
	fields.forEach((field) => {
		const input = form.elements[field.name];
		const pass1 = form.elements.pass1;

		if (!input.value.includes('@') && field.type === 'email') {
			errors.push(input);
		}

		if (input.value !== pass1.value && field.name === 'pass2') {
			errors.push(input);
		}

		if (input.value.length < 7 && field.type === 'password') {
			errors.push(input);
		}

		if (!input.checked && field.name === 'accept') {
			errors.push(input);
		}
	});

	return errors.length > 0 ? errors : null;
}

function setResetLabels(errors, fields, form) {
	fields.forEach((field) => {
		const input = form.elements[field.name];
		input.labels[0].style.color = '';
	});

	errors &&
		errors.forEach((field) => {
			const label = field.labels[0];
			label.style.color = 'red';
		});
}
