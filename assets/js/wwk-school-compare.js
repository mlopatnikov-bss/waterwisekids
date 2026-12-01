/* WWK family shortlist pilot. School facts come from the existing directory.
   Parent-entered quotes and notes stay in memory on this page. */
(function () {
  'use strict';
  function ready() {
    if (typeof SWIM_SCHOOLS_DATA === 'undefined') return;
    var results = document.getElementById('resultsArea');
    var panel = document.getElementById('comparePanel');
    var grid = document.getElementById('compareGrid');
    var status = document.getElementById('compareStatus');
    var budget = document.getElementById('compareBudget');
    var lessonWindow = document.getElementById('compareWindow');
    var skillBand = document.getElementById('compareSkillBand');
    var criteriaStatus = document.getElementById('compareCriteriaStatus');
    if (!results || !panel || !grid || !status) return;

    var records = new Map();
    var chosen = new Map();
    var notes = new Map();
    var pricePilot = null;
    var started = false;
    var incomingSource = new URLSearchParams(location.search).get('from');
    if (['level-crosswalk', 'when-to-start', 'makeup-guide', 'enrollment-checklist'].indexOf(incomingSource) !== -1) {
      window.dataLayer = window.dataLayer || [];
      (function () { window.dataLayer.push(arguments); })('event', 'lesson_finder_arrival', {
        finder_source: incomingSource, source_path: location.pathname, send_to: 'G-KP7R3NLS4F', transport_type: 'beacon'
      });
    }
    Object.keys(SWIM_SCHOOLS_DATA).forEach(function (state) {
      SWIM_SCHOOLS_DATA[state].forEach(function (school) {
        records.set(keyFor(school), school);
      });
    });

    function keyFor(school) {
      return encodeURIComponent([school.state, school.city, school.name, school.website].join('|'));
    }
    function text(parent, tag, value, className) {
      var el = document.createElement(tag);
      el.textContent = value;
      if (className) el.className = className;
      parent.appendChild(el);
      return el;
    }
    function field(parent, key, label, property, multiline) {
      var id = 'wwk-compare-' + Array.from(chosen.keys()).indexOf(key) + '-' + property;
      var caption = document.createElement('label');
      caption.htmlFor = id;
      caption.textContent = label;
      parent.appendChild(caption);
      var input = document.createElement(multiline ? 'textarea' : 'input');
      input.id = id;
      input.dataset.compareKey = key;
      input.dataset.compareField = property;
      input.value = (notes.get(key) || {})[property] || '';
      if (!multiline) input.type = 'text';
      if (property === 'total') input.inputMode = 'decimal';
      input.maxLength = multiline ? 240 : 100;
      parent.appendChild(input);
    }
    function money(raw) {
      var match = String(raw || '').trim().match(/^\$?([0-9]+(?:\.[0-9]{1,2})?)$/);
      return match ? Number(match[1]) : null;
    }
    function usd(value) { return '$' + Number(value).toFixed(2).replace(/\.00$/, ''); }
    function budgetLine(key) {
      var amount = money((notes.get(key) || {}).total);
      var limit = money(budget && budget.value);
      if (limit === null) return 'Add your first-month budget to compare school quotes.';
      if (amount === null) return 'Enter the school’s actual first-month quote to check it against your budget.';
      return amount <= limit ? 'Your quote is within your first-month budget.' : 'Your quote is above your first-month budget.';
    }
    function refreshCriteria() {
      if (!criteriaStatus) return;
      var parts = [];
      if (skillBand && skillBand.value.trim()) parts.push('Skill band to confirm: ' + skillBand.value.trim());
      if (lessonWindow && lessonWindow.value) parts.push('Preferred days: ' + lessonWindow.value);
      if (money(budget && budget.value) !== null) parts.push('First-month budget: ' + usd(money(budget.value)));
      criteriaStatus.textContent = parts.length ? parts.join(' · ') + '. These are your questions for each school; they are not verified listing filters.' : 'Add your preferences, then ask each school to confirm the fit.';
    }
    function matchingPrices(school) {
      if (!pricePilot || !Array.isArray(pricePilot.observations) || pricePilot.expires_on < new Date().toISOString().slice(0, 10)) return [];
      try {
        var site = new URL(school.website);
        var path = site.pathname.replace(/\/+$/, '');
        if (path.length < 8) return [];
        return pricePilot.observations.filter(function (row) {
          if (row.state !== school.state || row.city !== school.city || row.source_type !== 'official_provider') return false;
          if (row.price_qualifier === 'past_season_municipal_session') return false;
          var source = new URL(row.source_url);
          return source.hostname === site.hostname && (source.pathname.replace(/\/+$/, '') === path || source.pathname.startsWith(path + '/'));
        });
      } catch (_) { return []; }
    }
    function priceLine(row) {
      var qualifier = row.price_qualifier && row.price_qualifier.indexOf('starting_at') !== -1 ? 'Starting at ' : '';
      var duration = row.duration_minutes ? ' · ' + row.duration_minutes + ' minutes' : '';
      var lessons = row.lesson_count > 1 ? ' for ' + row.lesson_count + ' lessons (' + usd(row.normalized_per_lesson_usd) + '/lesson)' : ' per lesson';
      return qualifier + usd(row.listed_price_usd) + lessons + ' · ' + row.class_format.replace('_', ' ') + duration;
    }
    function renderPrices(card, school) {
      var rows = matchingPrices(school);
      var wrap = document.createElement('div');
      wrap.className = 'wwk-compare-prices';
      text(wrap, 'h4', 'Published price examples');
      if (!rows.length) {
        text(wrap, 'p', 'No current location-specific price in WWK’s checked pilot. Ask this school for a quote.');
      } else {
        rows.forEach(function (row) {
          text(wrap, 'p', priceLine(row));
          if (row.mandatory_fee_usd !== null) text(wrap, 'p', 'Required fee: ' + usd(row.mandatory_fee_usd) + ' ' + (row.mandatory_fee_label || '') + '. Confirm when it is charged.');
          var link = text(wrap, 'a', 'Official price source · checked ' + row.source_checked_on);
          link.href = row.source_url;
          link.target = '_blank';
          link.rel = 'noopener';
        });
        text(wrap, 'p', 'Published examples can differ by day, level, membership, or class format. Confirm your first-month total directly with the school.');
      }
      card.appendChild(wrap);
    }
    function officialUrl(raw) {
      try {
        var url = new URL(raw);
        return url.protocol === 'https:' ? url.href : null;
      } catch (_) { return null; }
    }
    function trackStart() {
      if (started) return;
      started = true;
      window.dataLayer = window.dataLayer || [];
      (function () { window.dataLayer.push(arguments); })('event', 'lesson_compare_start', {
        source_path: location.pathname, send_to: 'G-KP7R3NLS4F', transport_type: 'beacon'
      });
    }
    function refreshButtons() {
      results.querySelectorAll('[data-wwk-compare-key]').forEach(function (button) {
        var active = chosen.has(button.dataset.wwkCompareKey);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
        button.textContent = active ? 'Remove from compare' : 'Add to compare';
        var jump = button.closest('.school-card').querySelector('.wwk-compare-jump');
        if (jump) jump.hidden = !active;
      });
    }
    function render() {
      panel.hidden = chosen.size === 0;
      status.textContent = chosen.size ? chosen.size + ' of 3 schools selected' : '';
      grid.replaceChildren();
      chosen.forEach(function (school, key) {
        var card = document.createElement('article');
        card.className = 'school-card wwk-compare-card';
        text(card, 'h3', school.name, 'school-name');
        text(card, 'p', school.city + ', ' + school.state, 'wwk-compare-fact');
        text(card, 'p', 'Listed age programs: ' + ((school.programs || []).join(', ') || 'not stated'), 'wwk-compare-fact');
        text(card, 'p', 'Current openings and exact class fit: confirm with the school. Published prices below are dated examples, not a quote.', 'wwk-compare-fact');
        renderPrices(card, school);
        var fields = document.createElement('fieldset');
        text(fields, 'legend', 'Your private comparison notes');
        field(fields, key, 'First-month total quoted by school', 'total', false);
        field(fields, key, 'Lessons included and duration', 'lessons', false);
        field(fields, key, 'Next suitable opening', 'opening', false);
        field(fields, key, 'Does the school offer your preferred lesson days?', 'schedule', false);
        field(fields, key, 'Makeup or cancellation policy', 'policy', true);
        card.appendChild(fields);
        var result = text(card, 'p', budgetLine(key), 'wwk-compare-budget-result');
        result.dataset.budgetKey = key;
        var actions = document.createElement('div');
        actions.className = 'school-actions';
        var url = officialUrl(school.website);
        if (url) {
          var link = text(actions, 'a', 'Check official school site →');
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener';
          link.className = 'visit-site-btn';
        }
        var remove = text(actions, 'button', 'Remove');
        remove.type = 'button';
        remove.className = 'review-btn';
        remove.dataset.wwkRemoveKey = key;
        card.appendChild(actions);
        grid.appendChild(card);
      });
      refreshButtons();
    }
    results.addEventListener('click', function (event) {
      var button = event.target.closest('[data-wwk-compare-key]');
      if (!button) return;
      var key = button.dataset.wwkCompareKey;
      var school = records.get(key);
      if (!school) return;
      if (chosen.has(key)) chosen.delete(key);
      else if (chosen.size < 3) { chosen.set(key, school); trackStart(); }
      else { status.textContent = 'Choose up to three schools. Remove one before adding another.'; return; }
      render();
    });
    grid.addEventListener('click', function (event) {
      var button = event.target.closest('[data-wwk-remove-key]');
      if (!button) return;
      chosen.delete(button.dataset.wwkRemoveKey);
      render();
    });
    grid.addEventListener('input', function (event) {
      var input = event.target;
      if (!input.dataset.compareKey || !input.dataset.compareField) return;
      var entry = notes.get(input.dataset.compareKey) || {};
      entry[input.dataset.compareField] = input.value;
      notes.set(input.dataset.compareKey, entry);
      if (input.dataset.compareField === 'total') {
        grid.querySelectorAll('[data-budget-key]').forEach(function (node) {
          if (node.dataset.budgetKey === input.dataset.compareKey) node.textContent = budgetLine(input.dataset.compareKey);
        });
      }
    });
    if (budget) budget.addEventListener('input', function () {
      grid.querySelectorAll('[data-budget-key]').forEach(function (node) { node.textContent = budgetLine(node.dataset.budgetKey); });
      refreshCriteria();
    });
    if (lessonWindow) lessonWindow.addEventListener('change', refreshCriteria);
    if (skillBand) skillBand.addEventListener('input', refreshCriteria);
    fetch('/assets/data/price-index/pilot-observations.json', { credentials: 'omit' })
      .then(function (response) { if (!response.ok) throw new Error('price pilot unavailable'); return response.json(); })
      .then(function (data) { pricePilot = data; if (chosen.size) render(); })
      .catch(function () { /* The shortlist still works without price examples. */ });
    window.wwkCompareRefresh = refreshButtons;
    refreshCriteria();
    refreshButtons();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
