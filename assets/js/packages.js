/* Page-local search for the registry catalog. Static content remains readable without JS. */
(() => {
    'use strict';

    function initPackages() {
        const controls = document.getElementById('package-filter-controls');
        if (!controls) return;

        const entries = [...document.querySelectorAll('.package-entry[data-package]')];
        const rows = [...document.querySelectorAll('[data-package-row]')];
        const groups = [...document.querySelectorAll('[data-package-group]')];
        const input = document.getElementById('package-query');
        const category = document.getElementById('package-category');
        const clear = document.getElementById('package-clear');
        const count = document.getElementById('package-count');
        const empty = document.getElementById('package-empty');

        // The bilingual text, including signatures, is indexed without external services.
        const normalize = text => text.normalize('NFKC').toLocaleLowerCase().trim();
        const haystacks = new Map(entries.map(entry => [
            entry.dataset.package, normalize(entry.dataset.package + ' ' + entry.textContent)
        ]));

        const english = () => document.documentElement.lang === 'en';

        function localizeControls() {
            const en = english();
            input.placeholder = en ? 'e.g. dataframe, SQL, plot' : '例: dataframe, SQL, グラフ';
            for (const option of category.options) {
                option.textContent = en ? option.dataset.en : option.dataset.ja;
            }
        }

        function applyFilter() {
            const terms = normalize(input.value).split(/\s+/).filter(Boolean);
            const found = new Set();
            for (const entry of entries) {
                const matchesCategory = category.value === 'all' || entry.dataset.category === category.value;
                const matchesQuery = terms.every(term => haystacks.get(entry.dataset.package).includes(term));
                const selected = matchesCategory && matchesQuery;
                entry.hidden = !selected;
                if (selected) found.add(entry.dataset.package);
            }

            // Keep the concise index and the full references synchronized.
            for (const row of rows) row.hidden = !found.has(row.dataset.packageRow);
            for (const group of groups) {
                group.hidden = ![...group.querySelectorAll('[data-package]')].some(entry => !entry.hidden);
            }
            empty.hidden = found.size !== 0;
            count.textContent = english()
                ? found.size + ' of ' + entries.length + ' packages'
                : entries.length + '件中 ' + found.size + '件';
        }

        function reset() {
            input.value = '';
            category.value = 'all';
            applyFilter();
        }

        // An anchor from the shared site's TOC/search must work even after filtering.
        function revealAnchor() {
            if (!location.hash) return;
            let id;
            try { id = decodeURIComponent(location.hash.slice(1)); }
            catch { return; }
            const target = document.getElementById(id);
            if (target && target.closest('[hidden]')) {
                reset();
                // The browser may already have attempted to scroll while this target was hidden.
                requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
            }
        }

        input.addEventListener('input', applyFilter);
        category.addEventListener('change', applyFilter);
        clear.addEventListener('click', () => {
            reset();
            input.focus();
        });
        // Reveal before the default click scroll, including links to the current hash.
        document.addEventListener('click', event => {
            if (!(event.target instanceof Element)) return;
            const anchor = event.target.closest('a[href^="#"]');
            if (!anchor) return;
            let id;
            try { id = decodeURIComponent(anchor.hash.slice(1)); }
            catch { return; }
            const target = document.getElementById(id);
            if (target && target.closest('[hidden]')) reset();
        });
        window.addEventListener('hashchange', revealAnchor);

        // The common language switch changes html.lang; translate local controls as well.
        const observer = new MutationObserver(() => {
            localizeControls();
            applyFilter();
        });
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['lang'],
        });

        controls.hidden = false;
        localizeControls();
        applyFilter();
        revealAnchor();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPackages, {once: true});
    } else {
        initPackages();
    }
})();
