(function () {
    function showRegion(info, region) {
        var label = region.getAttribute('data-label') || '';
        var desc = region.getAttribute('data-desc') || '';

        info.innerHTML = '';

        var labelEl = document.createElement('p');
        labelEl.className = 'refdeck-plugin-hotspot-label';
        labelEl.textContent = label;
        info.appendChild(labelEl);

        if (desc) {
            var descEl = document.createElement('p');
            descEl.className = 'refdeck-plugin-hotspot-desc';
            descEl.textContent = desc;
            info.appendChild(descEl);
        }
    }

    document.querySelectorAll('.refdeck-plugin-hotspot').forEach(function (container) {
        // The author's SVG arrives escaped in an attribute, so that Markdown can't change it (as
        // page text, a blank line in the SVG would break it). getAttribute decodes it.
        var diagram = container.querySelector('.refdeck-plugin-hotspot-diagram');
        if (diagram) {
            diagram.innerHTML = (container.getAttribute('data-source') || '').trim();
        }

        var info = container.querySelector('.refdeck-plugin-hotspot-info');
        var hint = info ? info.innerHTML : '';
        var regions = container.querySelectorAll('.refdeck-plugin-hotspot-region');
        if (!info || !regions.length) { return; }

        var active = null;

        function activate(region) {
            if (active) { active.classList.remove('is-active'); }
            active = region;
            region.classList.add('is-active');
            showRegion(info, region);
        }

        function reset() {
            if (active) { active.classList.remove('is-active'); }
            active = null;
            info.innerHTML = hint;
        }

        regions.forEach(function (region) {
            region.setAttribute('tabindex', '0');
            region.setAttribute('role', 'button');
            if (region.getAttribute('data-label')) {
                region.setAttribute('aria-label', region.getAttribute('data-label'));
            }

            region.addEventListener('mouseenter', function () { activate(region); });
            region.addEventListener('focus', function () { activate(region); });
            region.addEventListener('click', function () { activate(region); });
        });

        container.addEventListener('mouseleave', reset);
    });
})();
