(function () {
    var DEFAULT_REFRESH_MS = 30000;
    var UNITS = [
        ['year', 31536000], ['month', 2592000], ['day', 86400],
        ['hour', 3600], ['minute', 60], ['second', 1]
    ];
    var rtf = (typeof Intl !== 'undefined' && Intl.RelativeTimeFormat)
        ? new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
        : null;

    function relative(date) {
        if (!rtf) { return null; }
        var seconds = (date.getTime() - Date.now()) / 1000;
        for (var i = 0; i < UNITS.length; i++) {
            var unit = UNITS[i][0], secs = UNITS[i][1];
            if (Math.abs(seconds) >= secs || unit === 'second') {
                return rtf.format(Math.round(seconds / secs), unit);
            }
        }
    }

    function render(el) {
        var date = new Date(el.dataset.refdeckTimestampValue);
        if (isNaN(date.getTime())) { return false; }

        var format = (el.dataset.refdeckTimestampFormat || 'both').toLowerCase();
        var showTz = el.dataset.refdeckTimestampTz === 'true';
        var absolute = date.toLocaleString(undefined, showTz ? { timeZoneName: 'short' } : undefined);
        var rel = relative(date);

        if (format === 'relative' && rel) {
            el.textContent = rel;
            el.title = absolute;
        } else if (format === 'absolute' || !rel) {
            el.textContent = absolute;
        } else {
            el.textContent = absolute + ' (' + rel + ')';
        }
        // relative text drifts stale ("5 minutes ago" frozen forever) unless re-rendered
        return format !== 'absolute' && !!rel;
    }

    document.querySelectorAll('.refdeck-plugin-timestamp[data-refdeck-timestamp-value]').forEach(function (el) {
        if (!render(el)) { return; }

        var refreshMs = parseFloat(el.dataset.refdeckTimestampRefresh) * 1000 || DEFAULT_REFRESH_MS;
        setInterval(function () { render(el); }, refreshMs);
    });
})();
