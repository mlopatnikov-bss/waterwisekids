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
    if (!results || !panel || !grid || !status) return;

    var records = new Map();
    var chosen = new Map();
    var notes = new Map();
    var started = false;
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
      input.maxLength = multiline ? 240 : 100;
      parent.appendChild(input);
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
        text(card, 'p', 'Current openings, exact class fit, and prices: confirm with the school.', 'wwk-compare-fact');
        var fields = document.createElement('fieldset');
        text(fields, 'legend', 'Your private comparison notes');
        field(fields, key, 'First-month total quoted by school', 'total', false);
        field(fields, key, 'Lessons included and duration', 'lessons', false);
        field(fields, key, 'Next suitable opening', 'opening', false);
        field(fields, key, 'Makeup or cancellation policy', 'policy', true);
        card.appendChild(fields);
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
    });
    window.wwkCompareRefresh = refreshButtons;
    refreshButtons();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
