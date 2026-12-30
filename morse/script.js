(function () {
    var MORSE_MAP = {
        A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.',
        H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.',
        O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
        U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
        0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-',
        5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.',
        '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.',
        '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-',
        '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
        '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.',
        '$': '...-..-', '@': '.--.-.'
    };

    var UNIT_MS = 80; // duration of one Morse "dit" - everything else scales off this
    var TONE_HZ = 600;

    // A prosign runs its letters together, so they get no gap between them.
    // Words are still separated.
    function toMorse(text, prosign) {
        return text.toUpperCase().split(/\s+/).map(function (word) {
            return word.split('').map(function (ch) {
                return MORSE_MAP[ch] || '';
            }).filter(Boolean).join(prosign ? '' : ' ');
        }).filter(Boolean).join(' / ');
    }

    var audioCtx = null;
    function getAudioContext() {
        if (!audioCtx) {
            var Ctx = window.AudioContext || window.webkitAudioContext;
            audioCtx = Ctx ? new Ctx() : null;
        }
        return audioCtx;
    }

    function beep(ctx, startTime, durationMs) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.frequency.value = TONE_HZ;
        osc.connect(gain);
        gain.connect(ctx.destination);
        gain.gain.setValueAtTime(0.15, startTime);
        osc.start(startTime);
        osc.stop(startTime + durationMs / 1000);
    }

    function flashLater(target, delayMs, durationMs) {
        window.setTimeout(function () {
            target.classList.add('refdeck-plugin-morse-lit');
            window.setTimeout(function () {
                target.classList.remove('refdeck-plugin-morse-lit');
            }, durationMs);
        }, delayMs);
    }

    // Builds one <span> per Morse character (including letter/word gaps) so
    // each dit/dash can be lit individually in step with playback.
    function buildSymbolSpans(codeEl, morse) {
        codeEl.innerHTML = '';
        return morse.split('').map(function (symbol) {
            var span = document.createElement('span');
            span.className = 'refdeck-plugin-morse-symbol';
            if (symbol === ' ' || symbol === '/') {
                span.classList.add('refdeck-plugin-morse-symbol-gap');
            }
            span.textContent = symbol;
            codeEl.appendChild(span);
            return span;
        });
    }

    // Standard Morse timing: a dash is 3 units, the gap between elements
    // within a letter is 1 unit, the gap between letters is 3 units, and the
    // gap between words is 7 units. Each branch below adds the element's own
    // duration plus the 1-unit inter-element gap; the letter/word gaps then
    // only need to add the *remaining* units on top of that.
    function play(el, morse, symbolSpans) {
        if (el.classList.contains('refdeck-plugin-morse-playing')) { return; }
        el.classList.add('refdeck-plugin-morse-playing');

        var ctx = getAudioContext();
        var now = ctx ? ctx.currentTime : 0;
        var t = 0;

        morse.split('').forEach(function (symbol, index) {
            var span = symbolSpans[index];
            if (symbol === '.') {
                if (ctx) { beep(ctx, now + t / 1000, UNIT_MS); }
                flashLater(el, t, UNIT_MS);
                if (span) { flashLater(span, t, UNIT_MS); }
                t += UNIT_MS + UNIT_MS;
            } else if (symbol === '-') {
                if (ctx) { beep(ctx, now + t / 1000, UNIT_MS * 3); }
                flashLater(el, t, UNIT_MS * 3);
                if (span) { flashLater(span, t, UNIT_MS * 3); }
                t += UNIT_MS * 3 + UNIT_MS;
            } else if (symbol === ' ') {
                t += UNIT_MS * 2; // top up the 1 unit already added to 3
            } else if (symbol === '/') {
                t += UNIT_MS * 2; // with the space either side, tops up to 7
            }
        });

        window.setTimeout(function () {
            el.classList.remove('refdeck-plugin-morse-playing');
        }, t);
    }

    document.querySelectorAll('.refdeck-plugin-morse[data-refdeck-morse-text]').forEach(function (el) {
        var text = el.dataset.refdeckMorseText || '';
        var morse = toMorse(text, el.dataset.refdeckMorseProsign === 'true');
        var codeEl = el.querySelector('.refdeck-plugin-morse-code');
        el.refdeckMorseSpans = codeEl ? buildSymbolSpans(codeEl, morse) : [];
        el.dataset.refdeckMorse = morse;
        el.setAttribute('aria-label', 'Play Morse code for ' + text);
    });

    document.addEventListener('click', function (event) {
        var el = event.target.closest('.refdeck-plugin-morse[data-refdeck-morse-text]');
        if (!el) { return; }
        play(el, el.dataset.refdeckMorse || '', el.refdeckMorseSpans || []);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') { return; }
        var el = event.target.closest('.refdeck-plugin-morse[data-refdeck-morse-text]');
        if (!el) { return; }
        event.preventDefault();
        play(el, el.dataset.refdeckMorse || '', el.refdeckMorseSpans || []);
    });
})();
