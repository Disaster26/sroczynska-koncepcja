// menu mobilne
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const otw = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!otw));
  menu.classList.toggle('otwarte', !otw);
  document.body.style.overflow = otw ? '' : 'hidden';
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', 'false');
  menu.classList.remove('otwarte');
  document.body.style.overflow = '';
}));

// programy: palec, mysz i strzałki
const tasma = document.querySelector('.tasma');
if (tasma) {
  const karty = tasma.querySelectorAll('.prog');
  const licz = document.querySelector('.strzalki .licz');
  const krok = () => karty[1] ? karty[1].offsetLeft - karty[0].offsetLeft : tasma.clientWidth;
  const idx = () => Math.round(tasma.scrollLeft / krok());
  const idz = i => tasma.scrollTo({ left: Math.max(0, Math.min(karty.length - 1, i)) * krok(), behavior: 'smooth' });
  document.querySelector('.strzalki .wstecz').addEventListener('click', () => idz(idx() - 1));
  document.querySelector('.strzalki .dalej').addEventListener('click', () => idz(idx() + 1));
  tasma.addEventListener('scroll', () => { licz.textContent = Math.min(karty.length, idx() + 1) + ' / ' + karty.length; }, { passive: true });
  tasma.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); idz(idx() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); idz(idx() - 1); }
  });
  let x0 = null, s0 = 0;
  tasma.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || tasma.scrollWidth <= tasma.clientWidth) return; x0 = e.clientX; s0 = tasma.scrollLeft; tasma.classList.add('ciagnie'); });
  window.addEventListener('pointermove', e => { if (x0 === null) return; tasma.scrollLeft = s0 - (e.clientX - x0); });
  window.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const d = e.clientX - x0; x0 = null; tasma.classList.remove('ciagnie');
    idz(Math.abs(d) > 60 ? Math.round(s0 / krok()) + (d < 0 ? 1 : -1) : idx());
  });
}

// formularze pokazowe
const pokaz = (id, tekst) => {
  const f = document.getElementById(id);
  if (!f) return;
  f.addEventListener('submit', e => { e.preventDefault(); f.querySelector('.info').textContent = tekst; });
};
pokaz('formularz', 'To podgląd strony - na docelowej stronie wiadomość trafi prosto na skrzynkę kontakt@lidiasroczynska.pl.');
pokaz('newsletter', 'To podgląd strony - na docelowej stronie zapis trafi do Pani listy newslettera.');

document.getElementById('rok').textContent = new Date().getFullYear();
