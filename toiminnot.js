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

	if (document.getElementById('esittely') && links.length > 0) {
		showSection('esittely');
	}

	document.querySelectorAll('.galleria-medianakyma').forEach(mediaGroup => {
		const items = Array.from(mediaGroup.querySelectorAll(':scope > figure'));
		if (items.length < 2) return;

		let activeIndex = 0;
		items.forEach((item, index) => {
			item.hidden = index !== activeIndex;
			item.setAttribute('aria-hidden', index === activeIndex ? 'false' : 'true');
		});

		mediaGroup.classList.add('karuselli');
		mediaGroup.insertAdjacentHTML('beforeend', `
			<button type="button" class="karuselli-nappi karuselli-vasen" aria-label="Edellinen media" data-direction="-1">&#8249;</button>
			<button type="button" class="karuselli-nappi karuselli-oikea" aria-label="Seuraava media" data-direction="1">&#8250;</button>
			<span class="karuselli-laskuri" aria-live="polite">1 / ${items.length}</span>
		`);

		const counter = mediaGroup.querySelector('.karuselli-laskuri');
		mediaGroup.querySelectorAll('.karuselli-nappi').forEach(button => {
			button.addEventListener('click', event => {
				event.preventDefault();
				activeIndex = (activeIndex + Number(button.dataset.direction) + items.length) % items.length;
				items.forEach((item, index) => {
					item.hidden = index !== activeIndex;
					item.setAttribute('aria-hidden', index === activeIndex ? 'false' : 'true');
					const video = item.querySelector('video');
					if (video && index !== activeIndex) video.pause();
				});
				counter.textContent = `${activeIndex + 1} / ${items.length}`;
			});
		});
	});
});
