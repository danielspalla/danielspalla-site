const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const setMenu = open => {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
};
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) nav.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});

const team = document.querySelectorAll('.roster button');
const character = document.querySelector('#character');
team.forEach(button => {
  button.addEventListener('click', () => {
    for (const item of team) item.setAttribute('aria-pressed',String(item === button));
    character.src = button.querySelector('img').src;
    document.querySelector('#name').textContent = button.getAttribute('aria-label');
    document.querySelector('#bio').textContent = button.dataset.bio;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      character.animate([{transform:'translateY(6px) scale(.94)'},{transform:'translateY(-4px)'},{transform:'none'}],{duration:240});
    }
  });
});

const viewer = document.querySelector('dialog');
if (viewer?.showModal) {
  const shots = [...document.querySelectorAll('.shot')];
  let current = 0;
  function show(index) {
    current = (index + shots.length) % shots.length;
    const shot = shots[current];
    document.querySelector('#large').src = shot.href;
    document.querySelector('#shot-title').textContent = shot.querySelector('span').textContent;
    document.querySelector('#caption').textContent = shot.dataset.caption;
    document.querySelector('#position').textContent = (current+1) + ' / ' + shots.length;
  }
  shots.forEach((shot, i) => shot.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  }));
  document.querySelector('#close').onclick = () => viewer.close();
  document.querySelector('#prev').onclick = () => show(current-1);
  document.querySelector('#next').onclick = () => show(current+1);
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current-1);
    if (event.key === 'ArrowRight') show(current+1);
  });
}
