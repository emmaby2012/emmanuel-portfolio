const toggle = document.getElementById('themeToggle');
const body = document.body;
const storageKey = 'portfolio-theme';

const savedTheme = localStorage.getItem(storageKey);
if (savedTheme === 'light') {
  body.classList.add('light');
  toggle.textContent = '☀';
}

toggle?.addEventListener('click', () => {
  body.classList.toggle('light');
  const lightMode = body.classList.contains('light');
  localStorage.setItem(storageKey, lightMode ? 'light' : 'dark');
  toggle.textContent = lightMode ? '☀' : '☾';
});
