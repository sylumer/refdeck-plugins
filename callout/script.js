(function () {
    // type -> default title text and icon glyph, used whenever the author
    // didn't supply a title="..." attribute. The template can't branch on an
    // attribute's *value* (only on whether an attribute was supplied at all),
    // so picking a sensible default label per type has to happen here.
    var TYPES = {
        note: { title: 'Note', icon: 'ℹ' },
        tip: { title: 'Tip', icon: '💡' },
        warning: { title: 'Warning', icon: '⚠' },
        danger: { title: 'Danger', icon: '⛔' }
    };

    // RefDeck escapes attribute values, so an entity typed in title="..."
    // (the only way to get a double quote in there) arrives as literal text.
    // A textarea decodes entities but never parses tags, so this can't inject HTML.
    function decodeEntities(text) {
        var area = document.createElement('textarea');
        area.innerHTML = text;
        return area.value;
    }

    document.querySelectorAll('.refdeck-plugin-callout[data-refdeck-callout-type]').forEach(function (el) {
        var type = (el.dataset.refdeckCalloutType || 'note').toLowerCase();
        var meta = TYPES[type];

        if (!meta) {
            // Unknown type="..." value - fall back to note styling rather
            // than shipping an unstyled box.
            el.classList.remove('refdeck-plugin-callout-' + type);
            el.classList.add('refdeck-plugin-callout-note');
            meta = TYPES.note;
        }

        var titleEl = el.querySelector('.refdeck-plugin-callout-title');
        if (!titleEl) { return; }

        var titleText = decodeEntities(el.dataset.refdeckCalloutTitle || '') || meta.title;
        titleEl.textContent = '';

        var icon = document.createElement('span');
        icon.className = 'refdeck-plugin-callout-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = meta.icon;

        titleEl.appendChild(icon);
        titleEl.appendChild(document.createTextNode(titleText));
    });
})();
