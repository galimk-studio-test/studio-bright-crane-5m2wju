const root = document.documentElement;
const preference = matchMedia('(prefers-color-scheme: dark)');
/** Apply the active platform or OS theme. @returns {void} */
function syncTheme() {
  root.classList.toggle('dark-heading', root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && preference.matches));
}
preference.addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(root, {attributes: true, attributeFilter: ['data-theme']});
syncTheme();
