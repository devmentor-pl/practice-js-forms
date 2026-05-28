const form = document.querySelector('form');
form.noValidate = true;

const checkData = e => {
	e.preventDefault();

	const email = form.elements.login;
	const password1 = form.elements.pass1;
	const password2 = form.elements.pass2;
	const confirm = form.elements['accept'];
	const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

	const errors = [];

	form.querySelectorAll('label').forEach(label => (label.style.color = ''));

	if (!emailRegex.test(email.value.trim())) {
		errors.push(email);
	}

	if (password1.value.length <= 6) {
		errors.push(password1);
	}

	if (password1.value !== password2.value) {
		errors.push(password2);
	}

	if (!confirm.checked) {
		errors.push(confirm);
	}

	if (errors.length > 0) {
		errors.forEach(err => {
			err.previousElementSibling.style.color = 'red';
		});
	} else {
		console.log('done');
	}
};

form.addEventListener('submit', checkData);
