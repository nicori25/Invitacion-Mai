'use strict';

const eventStart = Date.parse('2027-01-23T21:00:00-03:00');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const cover = document.querySelector('#cover');
const invitation = document.querySelector('#invitation');
const seal = document.querySelector('#open-invitation');
const soundtrack = document.querySelector('#soundtrack');
const music = document.querySelector('#music');
const musicStatus = document.querySelector('#music-status');

soundtrack.src = 'assets/audio/titanium.mp3';

function showMusicStatus(message) {
  musicStatus.textContent = message;
  musicStatus.hidden = false;
}

function updateMusicButton() {
  const paused = soundtrack.paused;
  music.setAttribute('aria-label', paused ? 'Reproducir Titanium' : 'Pausar Titanium');
  music.querySelector('use').setAttribute('href', paused ? '#icon-music' : '#icon-pause');
}

function playMusic() {
  musicStatus.hidden = true;
  soundtrack.play().catch((error) => {
    if (error.name !== 'AbortError') {
      showMusicStatus('No se pudo iniciar la música. Tocá el botón para reintentar.');
    }
  });
}

soundtrack.addEventListener('playing', () => {
  musicStatus.hidden = true;
  updateMusicButton();
});
soundtrack.addEventListener('pause', updateMusicButton);
music.addEventListener('click', () => {
  if (soundtrack.paused) {
    if (soundtrack.error) soundtrack.load();
    playMusic();
  } else {
    soundtrack.pause();
  }
});

function revealOnScroll() {
  if (!('IntersectionObserver' in window) || reducedMotion.matches) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('will-reveal');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -28px 0px' });

  for (const section of document.querySelectorAll('.reveal:not([hidden])')) {
    if (section.getBoundingClientRect().top < window.innerHeight) continue;
    section.classList.add('will-reveal');
    section.addEventListener('focusin', () => section.classList.remove('will-reveal'));
    observer.observe(section);
  }
}

function openInvitation() {
  if (cover.classList.contains('is-opening')) return;
  playMusic();
  seal.setAttribute('aria-disabled', 'true');
  cover.classList.add('is-opening');

  window.setTimeout(() => {
    invitation.hidden = false;
    music.hidden = false;
    document.body.classList.remove('sealed');
    cover.classList.add('is-leaving');
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('#invitation-title').focus({ preventScroll: true });
    revealOnScroll();
    window.setTimeout(() => { cover.hidden = true; }, reducedMotion.matches ? 0 : 550);
  }, reducedMotion.matches ? 0 : 1140);
}

const countdown = document.querySelector('#countdown-clock');
const clockParts = [...countdown.querySelectorAll('[data-unit]')];
const secondsPerUnit = [86400, 3600, 60, 1];
let clockInterval;

function updateCountdown() {
  let remaining = Math.max(0, Math.ceil((eventStart - Date.now()) / 1000));
  if (remaining === 0) {
    window.clearInterval(clockInterval);
    countdown.hidden = true;
    document.querySelector('#countdown-finished').hidden = false;
    return;
  }

  clockParts.forEach((part, index) => {
    const seconds = secondsPerUnit[index];
    const value = String(Math.floor(remaining / seconds)).padStart(2, '0');
    if (part.textContent !== value) part.textContent = value;
    remaining %= seconds;
  });
}

clockInterval = window.setInterval(updateCountdown, 250);
updateCountdown();

const photos = [
  { id: 3, alt: 'Mai de pie junto a una baranda, vestida de negro' },
  { id: 5, alt: 'Mai sentada al aire libre en el parque' },
  { id: 4, alt: 'Mai junto a una puerta de madera, vestida de negro' },
  { id: 1, alt: 'Mai mirando a cámara en un columpio de madera' },
  { id: 2, alt: 'Mai mirando hacia un lado en un columpio de madera' },
];
const gallery = document.querySelector('#gallery');
const galleryGrid = document.querySelector('#gallery-grid');
const lightbox = document.querySelector('#lightbox');
const fullPhoto = document.querySelector('#full-photo');
const photoPosition = document.querySelector('#photo-position');
const closePhoto = document.querySelector('#close-photo');
let currentPhoto = 0;
let photoTrigger;

function renderPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const { id, alt } = photos[currentPhoto];
  fullPhoto.src = `assets/photos/mai-${id}.webp`;
  fullPhoto.alt = alt;
  photoPosition.textContent = `${currentPhoto + 1} / ${photos.length}`;
}

photos.forEach(({ id, alt }, index) => {
  const thumbnail = document.createElement('img');
  thumbnail.src = `assets/photos/mai-${id}-thumb.webp`;
  thumbnail.alt = alt;
  thumbnail.loading = 'lazy';
  thumbnail.decoding = 'async';

  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `Ampliar foto ${index + 1}: ${alt}`);
  button.append(thumbnail);
  button.addEventListener('click', () => {
    photoTrigger = button;
    renderPhoto(index);
    lightbox.showModal();
    closePhoto.focus();
  });
  galleryGrid.append(button);
});

gallery.hidden = false;
document.querySelector('#previous-photo').addEventListener('click', () => renderPhoto(currentPhoto - 1));
document.querySelector('#next-photo').addEventListener('click', () => renderPhoto(currentPhoto + 1));
closePhoto.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('close', () => photoTrigger?.focus());
lightbox.addEventListener('click', (event) => {
  if (event.target !== lightbox) return;
  const { left, right, top, bottom } = lightbox.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    lightbox.close();
  }
});
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') renderPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') renderPhoto(currentPhoto + 1);
});

for (const field of document.querySelectorAll('.particles')) {
  for (let index = 0; index < 30; index += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.style.setProperty('--x', `${(index * 37 + 13) % 99}%`);
    particle.style.setProperty('--y', `${(index * 19 + 7) % 97}%`);
    particle.style.setProperty('--size', index % 7 === 0 ? '3px' : '1.5px');
    particle.style.setProperty('--duration', `${2.5 + index % 5 * .55}s`);
    particle.style.setProperty('--delay', `-${index * .31}s`);
    field.append(particle);
  }
}

if (!window.location.hash) {
  document.body.classList.add('sealed');
  invitation.hidden = true;
  cover.hidden = false;
  seal.addEventListener('click', openInvitation);
} else {
  music.hidden = false;
  revealOnScroll();
}
