(() => {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) {
        return;
    }

    const root = document.documentElement;
    const label = toggle.querySelector('.theme-toggle-label');

    function updateToggle() {
        const isDark = root.dataset.theme === 'dark';
        toggle.setAttribute('aria-pressed', String(isDark));
        toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
        label.textContent = isDark ? 'Light' : 'Dark';
    }

    toggle.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        updateToggle();
        try {
            localStorage.setItem('portfolio-theme', root.dataset.theme);
        } catch (error) {
            console.error('The theme preference could not be saved.', error);
        }
    });

    updateToggle();
})();
