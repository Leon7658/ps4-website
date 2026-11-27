// Mobile navigation: open/close the menu and close after selecting a section.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')];
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
sectionLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// Highlight the current section in the navigation while scrolling.
const sections = [...document.querySelectorAll('main > section[id]')];
function updateNavigation() {
  const threshold = document.querySelector('.site-header').offsetHeight + 100;
  let current = 'top';
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= threshold) current = section.id;
  });
  if (current === 'background') current = 'overview';
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = 'quiz';
  sectionLinks.forEach(link => {
    const active = link.getAttribute('href') === `#${current}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

// Results controls: update the interface only. Real R results will be connected later.
const modelButtons = [...document.querySelectorAll('[data-model]')];
const outcome = document.querySelector('#outcome');
let selectedModel = 'OLS';
function updateResults() {
  const outcomeLabel = outcome.options[outcome.selectedIndex].text;
  modelButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.model === selectedModel)));
  document.querySelector('#chart-title').textContent = `${selectedModel} · ${outcomeLabel}`;
  document.querySelector('#table-model').textContent = selectedModel;
  document.querySelector('#first-stage').hidden = selectedModel !== 'IV';
  document.querySelector('#result-status').textContent = `${selectedModel} · ${outcomeLabel} selected. Regression data have not been added yet.`;
}
modelButtons.forEach(button => button.addEventListener('click', () => {
  selectedModel = button.dataset.model;
  updateResults();
}));
outcome.addEventListener('change', updateResults);
updateResults();

// Sensitivity slider: display the assumed direct effect, not an estimated coefficient.
const delta = document.querySelector('#delta');
const deltaValue = document.querySelector('#delta-value');
function updateDelta() {
  const value = Number(delta.value);
  deltaValue.value = `${value > 0 ? '+' : ''}${value.toFixed(2)}`;
}
delta.addEventListener('input', updateDelta);
document.querySelector('#reset-delta').addEventListener('click', () => {
  delta.value = '0';
  updateDelta();
});
updateDelta();
