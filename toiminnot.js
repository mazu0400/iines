// Sivustolla ei ole tällä hetkellä lomaketoimintoa.

document.addEventListener('DOMContentLoaded', () => {
	const links = document.querySelectorAll('nav a[data-section]');
	const sections = document.querySelectorAll('main > section');

	function showSection(sectionId) {
		sections.forEach(section => {
			section.hidden = section.id !== sectionId;
		});

		links.forEach(link => {
			const active = link.dataset.section === sectionId;
			link.classList.toggle('aktiivinen', active);
			link.setAttribute('aria-current', active ? 'page' : 'false');
		});
	}

	links.forEach(link => {
		link.addEventListener('click', event => {
			event.preventDefault();
			showSection(link.dataset.section);
		});
	});

	const sectionLinks = document.querySelectorAll('a[href^="#"]');

	sectionLinks.forEach(link => {
		link.addEventListener('click', event => {
			const sectionId = link.getAttribute('href').slice(1);
			if (document.getElementById(sectionId)) {
				event.preventDefault();
				showSection(sectionId);
			}
		});
	});

	showSection('esittely');
});
