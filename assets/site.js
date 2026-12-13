const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-nav');
const mobile = matchMedia('(max-width: 800px)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('open', open);
}
function syncMenu() {
  menuButton.hidden = !mobile.matches;
  setMenu(false);
}
document.documentElement.classList.add('enhanced');
syncMenu();
mobile.addEventListener('change', syncMenu);
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
