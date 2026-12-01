// Lomakkeen modaalin avaaminen, sulkeminen ja kiitosviesti
document.addEventListener('DOMContentLoaded', function() {
	const avaaBtn = document.getElementById('avaa-lomake');
	const modal = document.getElementById('lomake-modal');
	const suljeBtn = document.getElementById('sulje-lomake');
	const form = document.getElementById('contact-form');

	if (avaaBtn && modal) {
		avaaBtn.addEventListener('click', function() {
			modal.style.display = 'flex';
		});
	}
	if (suljeBtn && modal && form) {
		suljeBtn.addEventListener('click', function() {
			modal.style.display = 'none';
			form.reset();
			form.innerHTML = `<label for="name">Nimi:</label>
				<input type="text" id="name" name="name" required>
				<label for="email">Sähköposti:</label>
				<input type="email" id="email" name="email" required>
				<label for="message">Viesti:</label>
				<textarea id="message" name="message" required></textarea>
				<button type="submit">Lähetä</button>`;
		});
	}
	if (form && modal) {
		form.addEventListener('submit', function(e) {
			e.preventDefault();
			form.innerHTML = '<p>Kiitos viestistäsi! Otan sinuun yhteyttä pian.</p>';
			setTimeout(() => {
				modal.style.display = 'none';
				form.innerHTML = `<label for="name">Nimi:</label>
					<input type="text" id="name" name="name" required>
					<label for="email">Sähköposti:</label>
					<input type="email" id="email" name="email" required>
					<label for="message">Viesti:</label>
					<textarea id="message" name="message" required></textarea>
					<button type="submit">Lähetä</button>`;
			}, 2000);
		});
	}
});
