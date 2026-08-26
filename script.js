const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
const packageSelect = document.querySelector('#package-select');
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const dialog = document.querySelector('#project-dialog');

const projects = {
  beauty: { kicker: 'BEAUTY / SALON', title: 'Atelier Belle', text: 'Un concept premium pentru saloane care vor programări mai simple și o imagine memorabilă.', features: ['Prezentare servicii și prețuri', 'Galerie foto elegantă', 'Programări online', 'Integrare Instagram și WhatsApp'] },
  auto: { kicker: 'AUTO SERVICE', title: 'DrivePoint', text: 'O prezență puternică și clară pentru un service auto modern, construită să genereze cereri.', features: ['Servicii și pachete auto', 'Cerere rapidă de programare', 'Hartă și contact direct', 'Design optimizat pentru mobil'] },
  cafe: { kicker: 'RESTAURANT / CAFE', title: 'Nørd Café', text: 'O experiență vizuală caldă, creată pentru a transforma meniul și atmosfera într-un motiv de vizită.', features: ['Meniu digital responsive', 'Galerie și povestea locației', 'Rezervare rapidă', 'Hartă și program actualizat'] }
};

function closeMenu() {
  nav.classList.remove('open');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.classList.toggle('active', open);
  navToggle.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20), { passive: true });

document.querySelectorAll('.package-select').forEach(button => {
  button.addEventListener('click', () => {
    packageSelect.value = button.dataset.package;
    setTimeout(() => packageSelect.focus(), 500);
  });
});

document.querySelectorAll('.project-open').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    document.querySelector('#dialog-kicker').textContent = project.kicker;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-text').textContent = project.text;
    document.querySelector('#dialog-features').innerHTML = project.features.map(item => `<li>${item}</li>`).join('');
    dialog.showModal();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.querySelector('#dialog-cta').addEventListener('click', () => dialog.close());

form.addEventListener('submit', event => {
  event.preventDefault();
  formStatus.className = 'form-status';
  if (!form.checkValidity()) {
    formStatus.textContent = 'Verifică, te rog, câmpurile obligatorii.';
    formStatus.classList.add('error');
    form.reportValidity();
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent(`Solicitare SV Digital — ${data.get('package')}`);
  const body = encodeURIComponent(`Nume: ${data.get('name')}\nEmail: ${data.get('email')}\nTelefon: ${data.get('phone') || '—'}\nInteres: ${data.get('package')}\n\nDespre proiect:\n${data.get('message')}`);
  formStatus.textContent = 'Se deschide aplicația ta de email…';
  formStatus.classList.add('success');
  window.location.href = `mailto:valerkasvetlicenco@icloud.com?subject=${subject}&body=${body}`;
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
document.querySelector('#year').textContent = new Date().getFullYear();
