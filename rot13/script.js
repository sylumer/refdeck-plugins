(function () {
    function rot13(text) {
        return text.replace(/[a-zA-Z]/g, function (letter) {
            var base = letter <= 'Z' ? 65 : 97;
            return String.fromCharCode((letter.charCodeAt(0) - base + 13) % 26 + base);
        });
    }

    function cipher(el) {
        el.textContent = rot13(el.dataset.rot13Plain || '');
        el.dataset.rot13Revealed = 'false';
        el.setAttribute('aria-pressed', 'false');
        el.title = 'Click to reveal';
    }

    function reveal(el) {
        el.textContent = el.dataset.rot13Plain || '';
        el.dataset.rot13Revealed = 'true';
        el.setAttribute('aria-pressed', 'true');
        el.title = 'Click to hide';
    }

    function toggle(el) {
        if (el.dataset.rot13Revealed === 'true') {
            cipher(el);
        } else {
            reveal(el);
        }
    }

    // Elements are already in the DOM by the time this script runs (it's
    // injected after the rendered body), so ciphering them now avoids a
    // flash of plain text - the CSS `visibility: hidden` pending state
    // covers the brief moment before this runs.
    document.querySelectorAll('[data-refdeck-rot13]').forEach(function (el) {
        cipher(el);
        el.classList.remove('refdeck-plugin-rot13-pending');
    });

    document.addEventListener('click', function (event) {
        var el = event.target.closest('[data-refdeck-rot13]');
        if (!el) { return; }
        toggle(el);
    });

    // role="button" + tabindex="0" in template.html make this focusable,
    // but only a real <button> gets Enter/Space activation for free - a
    // span with a role attribute still needs it wired up manually.
    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') { return; }

        var el = event.target.closest('[data-refdeck-rot13]');
        if (!el) { return; }

        event.preventDefault();
        toggle(el);
    });
})();
