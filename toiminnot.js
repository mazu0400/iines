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

	document.body.insertAdjacentHTML('beforeend', `
		<div class="kuvamodaali" aria-hidden="true" role="dialog" aria-label="Suurempi kuva">
			<button type="button" class="kuvamodaali-sulje" aria-label="Sulje suuri kuva">&times;</button>
			<button type="button" class="kuvamodaali-vasen" aria-label="Edellinen kuva">&#8249;</button>
			<img class="kuvamodaali-kuva" src="" alt="">
			<button type="button" class="kuvamodaali-oikea" aria-label="Seuraava kuva">&#8250;</button>
			<span class="kuvamodaali-laskuri" aria-live="polite"></span>
		</div>
	`);

	const kuvamodaali = document.querySelector('.kuvamodaali');
	const kuvamodaaliKuva = kuvamodaali.querySelector('.kuvamodaali-kuva');
	const suljeModaali = kuvamodaali.querySelector('.kuvamodaali-sulje');
	const vasenModaali = kuvamodaali.querySelector('.kuvamodaali-vasen');
	const oikeaModaali = kuvamodaali.querySelector('.kuvamodaali-oikea');
	const laskuriModaali = kuvamodaali.querySelector('.kuvamodaali-laskuri');
	let modaaliKuvat = [];
	let modaaliIndex = 0;

	function showModaaliKuva(index) {
		if (modaaliKuvat.length === 0) return;
		modaaliIndex = (index + modaaliKuvat.length) % modaaliKuvat.length;
		const kuva = modaaliKuvat[modaaliIndex];
		kuvamodaaliKuva.src = kuva.currentSrc || kuva.src;
		kuvamodaaliKuva.alt = kuva.alt;
		laskuriModaali.textContent = `${modaaliIndex + 1} / ${modaaliKuvat.length}`;
		const hasMultiple = modaaliKuvat.length > 1;
		vasenModaali.hidden = !hasMultiple;
		oikeaModaali.hidden = !hasMultiple;
		laskuriModaali.hidden = !hasMultiple;
	}

	function closeKuvamodaali() {
		kuvamodaali.classList.remove('kuvamodaali--avoin');
		kuvamodaali.setAttribute('aria-hidden', 'true');
		kuvamodaaliKuva.removeAttribute('src');
	}

	document.querySelectorAll('.galleria-kortti img').forEach(kuva => {
		kuva.className = `${kuva.className} galleria-kuva-klikkaus`.trim();
		kuva.setAttribute('role', 'button');
		kuva.setAttribute('tabindex', '0');

		function openKuvamodaali() {
			const kortti = kuva.closest('.galleria-kortti');
			modaaliKuvat = Array.from(kortti.querySelectorAll('.galleria-medianakyma img, .galleria-kortti > figure img'));
			if (modaaliKuvat.length === 0) modaaliKuvat = [kuva];
			const selectedIndex = modaaliKuvat.indexOf(kuva);
			showModaaliKuva(selectedIndex >= 0 ? selectedIndex : 0);
			kuvamodaali.classList.add('kuvamodaali--avoin');
			kuvamodaali.setAttribute('aria-hidden', 'false');
			suljeModaali.focus();
		}

		kuva.addEventListener('click', openKuvamodaali);
		kuva.addEventListener('keydown', event => {
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				openKuvamodaali();
			}
		});
	});

	vasenModaali.addEventListener('click', () => showModaaliKuva(modaaliIndex - 1));
	oikeaModaali.addEventListener('click', () => showModaaliKuva(modaaliIndex + 1));
	suljeModaali.addEventListener('click', closeKuvamodaali);
	kuvamodaali.addEventListener('click', event => {
		if (event.target === kuvamodaali) closeKuvamodaali();
	});
	document.addEventListener('keydown', event => {
		if (!kuvamodaali.classList.contains('kuvamodaali--avoin')) return;
		if (event.key === 'Escape') closeKuvamodaali();
		if (event.key === 'ArrowLeft') showModaaliKuva(modaaliIndex - 1);
		if (event.key === 'ArrowRight') showModaaliKuva(modaaliIndex + 1);
	});
});
