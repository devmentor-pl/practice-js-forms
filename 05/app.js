document.addEventListener('DOMContentLoaded', init);

function init() {
	const form = document.querySelector('form');
	form.addEventListener('submit', validate);
	form.noValidate = true;
}

function validate(e) {
	e.preventDefault();
	const errors = [];
	const firstName = e.target.firstName.value;
	const lastName = e.target.lastName.value;
	const street = e.target.street.value;
	const houseNumber = e.target.houseNumber.value;
	const flatNumber = e.target.flatNumber.value;
	const zip = e.target.zip.value;
	const city = e.target.city.value;
	const voivodeship = e.target.voivodeship.value;

	!isNotEmpty(firstName) && errors.push('First name is empty');
	!isNotEmpty(lastName) && errors.push('Last name is empty');
	!isNotEmpty(street) && errors.push('Street is empty');
	!isNotEmpty(houseNumber) && errors.push('House number is empty');
	!zipIsCorrect(zip) && errors.push('Zip code is incorrect');
	!isNotEmpty(city) && errors.push('City is empty');
	!isNotEmpty(voivodeship) && errors.push('Voivodeship is empty');

	if (errors.length > 0) {
		alert('Errors occured:\n' + errors.join('\n'));
	} else {
		alert('Ok, data sent');
		e.target.reset();
	}
}

function isNotEmpty(string = null) {
	if (string === null || string.trim() === '') {
		return false;
	}
	return true;
}

function zipIsCorrect(zip) {
	const regex = /[0-9]{2}-[0-9]{3}/g;
	return regex.test(zip);
}
