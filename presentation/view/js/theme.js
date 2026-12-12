/**
 * THEME.JS — Dual Theme Controller (Light & Dark)
 * Course: CS2229 - UIT VNUHCM | Academic Year 2026
 */

(function() {
    'use strict';

    const STORAGE_KEY = 'tabnet_uit_theme';
    const root = document.documentElement;

    function getPreferredTheme() {
        try {
            const storedTheme = localStorage.getItem(STORAGE_KEY);
            if (storedTheme === 'dark' || storedTheme === 'light') {
                return storedTheme;
            }
        } catch (e) {
            // In case localStorage is blocked by sandbox
        }
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function updateToggleButton(theme) {
        const btns = document.querySelectorAll('#theme-toggle, .theme-toggle-btn');
        btns.forEach(btn => {
            if (theme === 'dark') {
                // Sun Icon (click to go to light)
                btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
                btn.setAttribute('title', 'Chuyển sang chế độ Sáng (Light Mode)');
                btn.setAttribute('aria-label', 'Chuyển sang chế độ Sáng');
            } else {
                // Moon Icon (click to go to dark)
                btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
                btn.setAttribute('title', 'Chuyển sang chế độ Tối (Dark Mode)');
                btn.setAttribute('aria-label', 'Chuyển sang chế độ Tối');
            }
        });
    }

    window.setTheme = function(theme) {
        if (theme !== 'dark' && theme !== 'light') theme = 'light';
        root.setAttribute('data-theme', theme);
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {}
        updateToggleButton(theme);
        window.dispatchEvent(new CustomEvent('theme-changed', { detail: { theme } }));
    };

    window.toggleTheme = function() {
        const current = root.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        window.setTheme(next);
    };

    // Execute immediately so <html> gets data-theme before first paint
    const initialTheme = getPreferredTheme();
    root.setAttribute('data-theme', initialTheme);

    function initThemeButton() {
        const current = root.getAttribute('data-theme') || initialTheme;
        updateToggleButton(current);
        document.querySelectorAll('#theme-toggle, .theme-toggle-btn').forEach(btn => {
            btn.removeEventListener('click', window.toggleTheme);
            btn.addEventListener('click', window.toggleTheme);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initThemeButton);
    } else {
        initThemeButton();
    }
})();
