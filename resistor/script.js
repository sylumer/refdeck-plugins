(function () {
    var COLORS = {
        black:  { name: 'Black',  hex: '#26221f', digit: 0, mult: 1,    tcr: 250 },
        brown:  { name: 'Brown',  hex: '#7a4a2a', digit: 1, mult: 1e1,  tcr: 100 },
        red:    { name: 'Red',    hex: '#d1382c', digit: 2, mult: 1e2,  tcr: 50 },
        orange: { name: 'Orange', hex: '#e8792a', digit: 3, mult: 1e3,  tcr: 15 },
        yellow: { name: 'Yellow', hex: '#f0d030', digit: 4, mult: 1e4,  tcr: 25 },
        green:  { name: 'Green',  hex: '#3f9142', digit: 5, mult: 1e5,  tcr: 20 },
        blue:   { name: 'Blue',   hex: '#3b6fc9', digit: 6, mult: 1e6,  tcr: 10 },
        violet: { name: 'Violet', hex: '#8b4fc4', digit: 7, mult: 1e7,  tcr: 5 },
        grey:   { name: 'Grey',   hex: '#8c8c8c', digit: 8, mult: 1e8,  tcr: 1 },
        white:  { name: 'White',  hex: '#f5f5f0', digit: 9, mult: 1e9,  tcr: null },
        gold:   { name: 'Gold',   hex: '#cfa227', digit: null, mult: 0.1,  tcr: null },
        silver: { name: 'Silver', hex: '#c8c8c8', digit: null, mult: 0.01, tcr: null },
        pink:   { name: 'Pink',   hex: '#f2a0b9', digit: null, mult: 0.001, tcr: null },
        none:   { name: 'None',   hex: null, digit: null, mult: null, tcr: null }
    };

    var PALETTES = {
        digit: ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'],
        tcr: ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey']
    };

    // The multiplier and tolerance bands are the parts IEC 60062:2016 changed.
    var LEGACY = {
        minExponent: -2,
        mult: ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white', 'gold', 'silver'],
        tol: { brown: 1, red: 2, green: 0.5, blue: 0.25, violet: 0.1, grey: 0.05, gold: 5, silver: 10, none: 20 }
    };
    var CURRENT = {
        minExponent: -3,
        mult: LEGACY.mult.concat('pink'),
        tol: { brown: 1, red: 2, orange: 0.05, yellow: 0.02, green: 0.5, blue: 0.25, violet: 0.1, grey: 0.01, gold: 5, silver: 10, none: 20 }
    };

    function paletteFor(state, role) {
        if (role === 'mult') { return state.code.mult; }
        if (role === 'tol') { return Object.keys(state.code.tol); }
        return PALETTES[role];
    }

    var ROLE_LABEL = { digit: 'Digit', mult: 'Multiplier', tol: 'Tolerance', tcr: 'Temp. co.' };

    var MULT_BY_EXPONENT = {
        '-3': 'pink', '-2': 'silver', '-1': 'gold', 0: 'black', 1: 'brown', 2: 'red', 3: 'orange',
        4: 'yellow', 5: 'green', 6: 'blue', 7: 'violet', 8: 'grey', 9: 'white'
    };

    var DEFAULT_COLORS = {
        4: ['red', 'violet', 'orange', 'gold'],
        5: ['brown', 'black', 'black', 'red', 'brown'],
        6: ['brown', 'black', 'black', 'red', 'brown', 'brown']
    };

    var UNIT_MULTIPLIER = { R: 1, K: 1e3, M: 1e6, G: 1e9 };

    function rolesFor(bandCount) {
        if (bandCount === 4) { return ['digit', 'digit', 'mult', 'tol']; }
        if (bandCount === 6) { return ['digit', 'digit', 'digit', 'mult', 'tol', 'tcr']; }
        return ['digit', 'digit', 'digit', 'mult', 'tol'];
    }

    // Accepts plain values ("270", "4.7k", "1.5M") and the embedded-unit
    // notation printed on datasheets ("4k7", "2M2", "6R8") where the unit
    // letter itself stands in for the decimal point.
    function parseResistance(raw) {
        if (!raw) { return null; }
        var s = raw.trim().toUpperCase().replace(/,/g, '').replace(/OHMS?|Ω/g, '');
        if (!s) { return null; }

        var embedded = s.match(/^(\d+)([RKMG])(\d+)?$/);
        if (embedded) {
            var num = parseFloat(embedded[1] + (embedded[3] ? '.' + embedded[3] : ''));
            return num * UNIT_MULTIPLIER[embedded[2]];
        }

        var plain = s.match(/^(\d+(?:\.\d+)?)\s*([RKMG])?$/);
        if (plain) {
            var n = parseFloat(plain[1]);
            return plain[2] ? n * UNIT_MULTIPLIER[plain[2]] : n;
        }

        return null;
    }

    function formatOhms(value) {
        var units = [[1e9, 'GΩ'], [1e6, 'MΩ'], [1e3, 'kΩ'], [1, 'Ω']];
        for (var i = 0; i < units.length; i++) {
            var threshold = units[i][0];
            if (value >= threshold || threshold === 1) {
                var scaled = Math.round((value / threshold) * 1000) / 1000;
                return scaled.toString() + ' ' + units[i][1];
            }
        }
        return value.toString() + ' Ω';
    }

    // Expresses `value` as `sig` significant digits times a power of ten
    // that a multiplier band can represent (10^minExponent .. 10^9), rounding to the
    // nearest representable band combination.
    function decompose(value, sig, minExponent) {
        if (!(value > 0)) { return null; }

        var exponent = Math.floor(Math.log10(value)) - (sig - 1);
        var mantissa = Math.round(value / Math.pow(10, exponent));

        if (mantissa >= Math.pow(10, sig)) {
            mantissa = Math.round(mantissa / 10);
            exponent += 1;
        }
        while (exponent < minExponent) { mantissa = Math.round(mantissa / 10); exponent += 1; }
        while (exponent > 9) { mantissa = mantissa * 10; exponent -= 1; }

        var digitsStr = String(mantissa);
        while (digitsStr.length < sig) { digitsStr = '0' + digitsStr; }
        digitsStr = digitsStr.slice(0, sig);

        return { digits: digitsStr.split('').map(Number), exponent: exponent };
    }

    function computeValue(state) {
        var roles = rolesFor(state.bandCount);
        var digits = [];
        var multKey = null, tolKey = null, tcrKey = null;

        roles.forEach(function (role, i) {
            var key = state.colors[i];
            if (role === 'digit') { digits.push(COLORS[key].digit); }
            else if (role === 'mult') { multKey = key; }
            else if (role === 'tol') { tolKey = key; }
            else if (role === 'tcr') { tcrKey = key; }
        });

        var mantissa = parseInt(digits.join(''), 10);
        var ohms = mantissa * COLORS[multKey].mult;

        return {
            ohms: ohms,
            tolerance: tolKey ? state.code.tol[tolKey] : null,
            tcr: tcrKey ? COLORS[tcrKey].tcr : null
        };
    }

    function applyValue(state, valueOhms, tolerancePercent) {
        var roles = rolesFor(state.bandCount);
        var sig = state.bandCount === 4 ? 2 : 3;
        var decomposed = decompose(valueOhms, sig, state.code.minExponent);
        if (!decomposed) { return; }

        var digitIndex = 0;
        roles.forEach(function (role, i) {
            if (role === 'digit') {
                state.colors[i] = PALETTES.digit[decomposed.digits[digitIndex]];
                digitIndex += 1;
            } else if (role === 'mult') {
                state.colors[i] = MULT_BY_EXPONENT[decomposed.exponent];
            } else if (role === 'tol' && tolerancePercent != null) {
                var tolKey = paletteFor(state, 'tol').filter(function (k) { return state.code.tol[k] === tolerancePercent; })[0];
                if (tolKey) { state.colors[i] = tolKey; }
            }
        });
    }

    function randomPick(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    // Fixed x/width layout for a resistor's coloured bands: digits + the
    // multiplier cluster left, tolerance (+ temp. co.) held apart near the
    // right lead - the same visual gap the card's own "Reading direction"
    // section describes as the cue for which way round to read a resistor.
    function bandGeometry(bandCount) {
        var roles = rolesFor(bandCount);
        var bandWidth = 15;
        var innerGap = 9;
        var clusterGap = 26;
        var rightRoles = roles.filter(function (r) { return r === 'tol' || r === 'tcr'; });
        var leftCount = bandCount - rightRoles.length;

        var xs = [];
        var x = 72;
        for (var i = 0; i < leftCount; i++) {
            xs.push(x);
            x += bandWidth + innerGap;
        }

        var rightWidth = rightRoles.length * bandWidth + (rightRoles.length - 1) * innerGap;
        var rightStart = 270 - rightWidth;
        for (var j = 0; j < rightRoles.length; j++) {
            xs.push(rightStart + j * (bandWidth + innerGap));
        }

        return { xs: xs, width: bandWidth };
    }

    function buildSvg() {
        var svgNS = 'http://www.w3.org/2000/svg';
        var svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 340 100');
        svg.setAttribute('class', 'refdeck-plugin-resistor-svg');
        svg.setAttribute('aria-hidden', 'true');

        var leadLeft = document.createElementNS(svgNS, 'line');
        leadLeft.setAttribute('class', 'refdeck-plugin-resistor-lead');
        leadLeft.setAttribute('x1', 0); leadLeft.setAttribute('y1', 50);
        leadLeft.setAttribute('x2', 50); leadLeft.setAttribute('y2', 50);

        var leadRight = document.createElementNS(svgNS, 'line');
        leadRight.setAttribute('class', 'refdeck-plugin-resistor-lead');
        leadRight.setAttribute('x1', 290); leadRight.setAttribute('y1', 50);
        leadRight.setAttribute('x2', 340); leadRight.setAttribute('y2', 50);

        var body = document.createElementNS(svgNS, 'rect');
        body.setAttribute('class', 'refdeck-plugin-resistor-body');
        body.setAttribute('x', 46); body.setAttribute('y', 20);
        body.setAttribute('width', 248); body.setAttribute('height', 60);
        body.setAttribute('rx', 24); body.setAttribute('ry', 24);

        var group = document.createElementNS(svgNS, 'g');
        group.setAttribute('class', 'refdeck-plugin-resistor-bandgroup');

        svg.appendChild(leadLeft);
        svg.appendChild(leadRight);
        svg.appendChild(body);
        svg.appendChild(group);

        return { svg: svg, group: group };
    }

    function buildOne(root) {
        var svgNS = 'http://www.w3.org/2000/svg';
        var initialBands = parseInt(root.dataset.refdeckResistorBands, 10);
        var state = {
            code: root.dataset.refdeckResistorLegacy === 'true' ? LEGACY : CURRENT,
            bandCount: [4, 5, 6].indexOf(initialBands) !== -1 ? initialBands : 4,
            colors: []
        };
        state.colors = DEFAULT_COLORS[state.bandCount].slice();

        root.innerHTML = '';

        var controls = document.createElement('div');
        controls.className = 'refdeck-plugin-resistor-controls';
        var bandButtons = {};
        [4, 5, 6].forEach(function (count) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'refdeck-plugin-resistor-bandbtn';
            btn.textContent = count + '-band';
            btn.addEventListener('click', function () { setBandCount(count); });
            controls.appendChild(btn);
            bandButtons[count] = btn;
        });

        var stage = document.createElement('div');
        stage.className = 'refdeck-plugin-resistor-stage';
        var built = buildSvg();
        stage.appendChild(built.svg);

        var readout = document.createElement('div');
        readout.className = 'refdeck-plugin-resistor-readout';
        var valueEl = document.createElement('span');
        valueEl.className = 'refdeck-plugin-resistor-readout-value';
        var tolEl = document.createElement('span');
        tolEl.className = 'refdeck-plugin-resistor-readout-tol';
        var tcrEl = document.createElement('span');
        tcrEl.className = 'refdeck-plugin-resistor-readout-tcr';
        var veil = document.createElement('button');
        veil.type = 'button';
        veil.className = 'refdeck-plugin-resistor-veil';
        veil.textContent = 'Reveal';
        veil.addEventListener('click', function () {
            root.classList.remove('refdeck-plugin-resistor-quizzed');
        });
        readout.appendChild(valueEl);
        readout.appendChild(tolEl);
        readout.appendChild(tcrEl);
        readout.appendChild(veil);

        var rows = document.createElement('div');
        rows.className = 'refdeck-plugin-resistor-rows';

        var reverse = document.createElement('div');
        reverse.className = 'refdeck-plugin-resistor-reverse';
        var input = document.createElement('input');
        input.type = 'text';
        input.className = 'refdeck-plugin-resistor-input';
        input.placeholder = 'e.g. 4.7k';
        input.setAttribute('aria-label', 'Resistance to set');
        var tolSelect = document.createElement('select');
        tolSelect.className = 'refdeck-plugin-resistor-tol-select';
        tolSelect.setAttribute('aria-label', 'Tolerance to set');
        paletteFor(state, 'tol').forEach(function (key) {
            var opt = document.createElement('option');
            opt.value = key;
            opt.textContent = '±' + state.code.tol[key] + '%';
            tolSelect.appendChild(opt);
        });
        var applyBtn = document.createElement('button');
        applyBtn.type = 'button';
        applyBtn.className = 'refdeck-plugin-resistor-apply';
        applyBtn.textContent = 'Set bands';
        var randomBtn = document.createElement('button');
        randomBtn.type = 'button';
        randomBtn.className = 'refdeck-plugin-resistor-randomize';
        randomBtn.textContent = 'Randomise (quiz me)';
        var hint = document.createElement('div');
        hint.className = 'refdeck-plugin-resistor-hint';
        hint.textContent = 'Also understands datasheet shorthand like 4k7 or 2M2.';
        reverse.appendChild(input);
        reverse.appendChild(tolSelect);
        reverse.appendChild(applyBtn);
        reverse.appendChild(randomBtn);
        reverse.appendChild(hint);

        var caption = document.createElement('div');
        caption.className = 'refdeck-plugin-resistor-caption';
        caption.textContent = root.dataset.refdeckResistorCaption || '';

        root.appendChild(controls);
        root.appendChild(stage);
        root.appendChild(readout);
        root.appendChild(rows);
        root.appendChild(reverse);
        root.appendChild(caption);

        function setBandCount(count) {
            var current = computeValue(state);
            state.bandCount = count;
            state.colors = DEFAULT_COLORS[count].slice();
            if (isFinite(current.ohms) && current.ohms > 0) {
                applyValue(state, current.ohms, current.tolerance);
            }
            render();
        }

        function setColor(index, key, bandEl) {
            state.colors[index] = key;
            root.classList.remove('refdeck-plugin-resistor-quizzed');
            if (bandEl) {
                bandEl.classList.add('refdeck-plugin-resistor-flash');
                window.setTimeout(function () { bandEl.classList.remove('refdeck-plugin-resistor-flash'); }, 220);
            }
            render();
        }

        function render() {
            [4, 5, 6].forEach(function (count) {
                bandButtons[count].classList.toggle('refdeck-plugin-resistor-active', count === state.bandCount);
            });

            var roles = rolesFor(state.bandCount);
            var geometry = bandGeometry(state.bandCount);

            built.group.innerHTML = '';
            rows.innerHTML = '';

            roles.forEach(function (role, i) {
                var colorKey = state.colors[i];
                var color = COLORS[colorKey];

                var rect = document.createElementNS(svgNS, 'rect');
                rect.setAttribute('class', 'refdeck-plugin-resistor-band' + (colorKey === 'none' ? ' refdeck-plugin-resistor-band-none' : ''));
                rect.setAttribute('x', geometry.xs[i]);
                rect.setAttribute('y', 20);
                rect.setAttribute('width', geometry.width);
                rect.setAttribute('height', 60);
                if (colorKey !== 'none') { rect.setAttribute('fill', color.hex); }
                rect.setAttribute('role', 'button');
                rect.setAttribute('tabindex', '0');
                rect.setAttribute('aria-label', ROLE_LABEL[role] + ' band, currently ' + color.name);
                var title = document.createElementNS(svgNS, 'title');
                title.textContent = ROLE_LABEL[role] + ': ' + color.name;
                rect.appendChild(title);
                var focusRow = function () {
                    var target = rows.children[i];
                    if (target) {
                        target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                        var firstSwatch = target.querySelector('button');
                        if (firstSwatch) { firstSwatch.focus(); }
                    }
                };
                rect.addEventListener('click', focusRow);
                rect.addEventListener('keydown', function (event) {
                    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); focusRow(); }
                });
                built.group.appendChild(rect);

                var row = document.createElement('div');
                row.className = 'refdeck-plugin-resistor-row';
                var label = document.createElement('span');
                label.className = 'refdeck-plugin-resistor-row-label';
                label.textContent = 'Band ' + (i + 1) + ' – ' + ROLE_LABEL[role];
                row.appendChild(label);

                var swatches = document.createElement('div');
                swatches.className = 'refdeck-plugin-resistor-swatches';
                paletteFor(state, role).forEach(function (key) {
                    var swatch = document.createElement('button');
                    swatch.type = 'button';
                    swatch.className = 'refdeck-plugin-resistor-swatch' + (key === 'none' ? ' refdeck-plugin-resistor-swatch-none' : '');
                    if (key !== 'none') { swatch.style.background = COLORS[key].hex; }
                    swatch.setAttribute('aria-pressed', String(key === colorKey));
                    swatch.setAttribute('aria-label', COLORS[key].name);
                    swatch.title = COLORS[key].name;
                    swatch.addEventListener('click', function () { setColor(i, key, rect); });
                    swatches.appendChild(swatch);
                });
                row.appendChild(swatches);

                var current = document.createElement('span');
                current.className = 'refdeck-plugin-resistor-row-current';
                current.textContent = color.name;
                row.appendChild(current);

                rows.appendChild(row);
            });

            var result = computeValue(state);
            valueEl.textContent = isFinite(result.ohms) ? formatOhms(result.ohms) : '—';
            tolEl.textContent = result.tolerance != null ? '±' + result.tolerance + '%' : '';
            tcrEl.textContent = result.tcr != null ? result.tcr + ' ppm/°C' : '';
        }

        applyBtn.addEventListener('click', function () {
            var ohms = parseResistance(input.value);
            if (ohms == null || ohms <= 0) { return; }
            applyValue(state, ohms, state.code.tol[tolSelect.value]);
            root.classList.remove('refdeck-plugin-resistor-quizzed');
            render();
        });
        input.addEventListener('keydown', function (event) {
            if (event.key === 'Enter') { event.preventDefault(); applyBtn.click(); }
        });

        randomBtn.addEventListener('click', function () {
            var roles = rolesFor(state.bandCount);
            state.colors = roles.map(function (role) { return randomPick(paletteFor(state, role)); });
            root.classList.add('refdeck-plugin-resistor-quizzed');
            render();
        });

        var presetValue = parseResistance(root.dataset.refdeckResistorValue || '');
        var presetTolerance = parseFloat(root.dataset.refdeckResistorTolerance);
        if (presetValue != null && presetValue > 0) {
            applyValue(state, presetValue, isNaN(presetTolerance) ? null : presetTolerance);
        }

        render();
    }

    document.querySelectorAll('.refdeck-plugin-resistor').forEach(buildOne);
})();
