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
const navLinks = [...navigation.querySelectorAll('a')];
if (document.querySelector('.hero')) {
  const sections = navLinks.map(a => document.getElementById(a.hash.slice(1)));
  let scheduled = false;
  function updateCurrent() {
    let current = 0;
    for (let i = 1; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= window.innerHeight * .33) current = i;
    }
    navLinks.forEach((link,i) => {
      if (i === current) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  updateCurrent();
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateCurrent);
    }
  }, {passive:true});
} else {
  navigation.querySelector('[href$="#case-studies"]').setAttribute('aria-current','location');
}
