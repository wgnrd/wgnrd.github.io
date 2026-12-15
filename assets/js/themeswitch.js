const checkbox = document.querySelector('input[name=theme_switch]');

// saved choice wins, otherwise follow the OS preference (head script already applied it before paint)
const theme =
  document.documentElement.getAttribute('data-theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', theme);
checkbox.checked = theme === 'dark';

checkbox.addEventListener('change', (cb) => {
  const next = cb.target.checked ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem('theme', next);
  } catch (e) {}
});
