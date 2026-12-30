(function () {
    // Modifier/key aliases -> a standardized label and (where one exists) an
    // icon glyph. Matching is case-insensitive; canonical keys are already
    // upper/lowercase-normalized here.
    var KEY_MAP = {
        WIN: { label: 'Win', icon: '⊞' },
        WINDOWS: { label: 'Win', icon: '⊞' },
        CTRL: { label: 'Ctrl', icon: '⌃' },
        CONTROL: { label: 'Ctrl', icon: '⌃' },
        ALT: { label: 'Alt', icon: '⌥' },
        OPT: { label: 'Alt', icon: '⌥' },
        OPTION: { label: 'Alt', icon: '⌥' },
        CMD: { label: 'Cmd', icon: '⌘' },
        COMMAND: { label: 'Cmd', icon: '⌘' },
        SHIFT: { label: 'Shift', icon: '⇧' },

        // A handful of other common keys that read much better as an icon
        // or a consistently-cased label than as raw author input.
        ENTER: { label: 'Enter', icon: '⏎' },
        RETURN: { label: 'Enter', icon: '⏎' },
        ESC: { label: 'Esc', icon: '⎋' },
        ESCAPE: { label: 'Esc', icon: '⎋' },
        TAB: { label: 'Tab', icon: '⇥' },
        SPACE: { label: 'Space', icon: '␣' },
        BACKSPACE: { label: 'Backspace', icon: '⌫' },
        DELETE: { label: 'Delete', icon: '⌦' },
        CAPSLOCK: { label: 'Caps Lock', icon: '⇪' },
        UP: { label: 'Up', icon: '↑' },
        DOWN: { label: 'Down', icon: '↓' },
        LEFT: { label: 'Left', icon: '←' },
        RIGHT: { label: 'Right', icon: '→' }
    };

    function titleCase(token) {
        return token.charAt(0).toUpperCase() + token.slice(1).toLowerCase();
    }

    function renderKey(rawToken) {
        var token = rawToken.trim();
        if (!token) { return null; }

        var known = KEY_MAP[token.toUpperCase()];
        var label = known ? known.label : titleCase(token);

        var kbd = document.createElement('kbd');

        if (known && known.icon) {
            var icon = document.createElement('span');
            icon.className = 'refdeck-plugin-kbd-icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = known.icon;
            kbd.appendChild(icon);
        }

        kbd.appendChild(document.createTextNode(label));
        return kbd;
    }

    function renderCombo(container) {
        var raw = container.dataset.refdeckKbd || '';
        var tokens = raw.split('+').map(function (part) { return part.trim(); }).filter(Boolean);

        container.textContent = '';
        container.setAttribute('role', 'group');
        container.setAttribute('aria-label', tokens.join(' + '));

        tokens.forEach(function (token, index) {
            if (index > 0) {
                var sep = document.createElement('span');
                sep.className = 'refdeck-plugin-kbd-sep';
                sep.setAttribute('aria-hidden', 'true');
                sep.textContent = '+';
                container.appendChild(sep);
            }

            var key = renderKey(token);
            if (key) {
                container.appendChild(key);
            }
        });
    }

    document.querySelectorAll('.refdeck-plugin-kbd[data-refdeck-kbd]').forEach(renderCombo);
})();
