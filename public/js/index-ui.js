(function () {
    const themeKey = 'members-only-theme';
    const avatarSources = [
        '/avatars/avatar-1.svg',
        '/avatars/avatar-2.svg',
        '/avatars/avatar-3.svg',
        '/avatars/avatar-4.svg'
    ];

    function hashSeed(seed) {
        const value = String(seed || '');
        let hash = 0;

        for (let i = 0; i < value.length; i += 1) {
            hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
        }

        return hash;
    }

    function applyAvatar() {
        const avatarSlot = document.querySelector('[data-user-avatar]');

        if (!avatarSlot) {
            return;
        }

        const seed = avatarSlot.getAttribute('data-avatar-seed') || '';
        const avatarUrl = avatarSources[hashSeed(seed) % avatarSources.length];
        avatarSlot.style.backgroundImage = `url("${avatarUrl}")`;
    }

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;

        const toggle = document.querySelector('[data-theme-toggle]');
        if (toggle) {
            toggle.setAttribute('aria-pressed', String(theme === 'dark'));
        }
    }

    function getInitialTheme() {
        const savedTheme = window.localStorage.getItem(themeKey);
        if (savedTheme === 'dark' || savedTheme === 'light') {
            return savedTheme;
        }

        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    }

    applyAvatar();
    applyTheme(getInitialTheme());

    const toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
        toggle.addEventListener('click', () => {
            const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            window.localStorage.setItem(themeKey, nextTheme);
            applyTheme(nextTheme);
        });
    }
})();
