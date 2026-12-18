const root = document.documentElement;
const dark = matchMedia('(prefers-color-scheme: dark)');
/** Sync native browser surfaces with the active theme. @returns {void} */
function syncTheme() {
  const theme = root.dataset.theme;
  root.style.colorScheme = theme === 'dark' || (theme !== 'light' && dark.matches) ? 'dark' : 'light';
}
syncTheme();
dark.addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
