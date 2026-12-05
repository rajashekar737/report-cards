const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { subjects, reports, getAssessmentGradeStatus, validateReportData } = require('../app.js');

function createElement(dataset = {}) {
  const listeners = {};
  return {
    dataset,
    attributes: {},
    classList: {
      values: new Set(),
      toggle(name, enabled) { enabled ? this.values.add(name) : this.values.delete(name); }
    },
    innerHTML: '',
    textContent: '',
    hidden: false,
    tabIndex: 0,
    addEventListener(type, listener) { listeners[type] = listener; },
    dispatch(type, event = {}) { return listeners[type]?.(event); },
    setAttribute(name, value) { this.attributes[name] = value; },
    focus() { this.focused = true; },
    querySelector(selector) {
      if (!this.children[selector]) this.children[selector] = createElement();
      return this.children[selector];
    },
    children: {}
  };
}

function createApplicationHarness(hash = '') {
  const cards = Object.keys(reports).map(key => createElement({ report: key }));
  const elements = {
    '#summary-grid': createElement(), '#marks-table': createElement(), '#final-result-strip': createElement(),
    '#mobile-final-list': createElement(), '#data-notice': createElement(), '#report-view': createElement(),
    '#report-eyebrow': createElement(), '#report-title': createElement(), '#report-subtitle': createElement(),
    '#report-weightage': createElement(), '#table-caption': createElement(), '#report-status': createElement(),
    '#print-report': createElement(), '.report-card-grid': createElement()
  };
  const windowListeners = {};
  const window = {
    location: { pathname: '/index.html', search: '', hash },
    history: { replaceState(_state, _title, url) { window.location.hash = url.slice(url.indexOf('#')); } },
    addEventListener(type, listener) { windowListeners[type] = listener; },
    print() { window.printed = true; }
  };
  const document = {
    querySelector(selector) { return elements[selector]; },
    querySelectorAll(selector) { return selector === '[data-report]' ? cards : []; }
  };
  const source = fs.readFileSync(require.resolve('../app.js'), 'utf8');
  vm.runInNewContext(source, { document, window, URLSearchParams, console: { info() {}, error(message) { throw new Error(message); } } });
  return { cards, elements, window, windowListeners };
}

test('report data passes the application validation rules', () => {
  assert.deepEqual(validateReportData(), []);
});

test('all five report types remain available', () => {
  assert.deepEqual(Object.keys(reports), ['fa1', 'fa2', 'midterm', 'annual', 'final']);
});

test('final total and percentage remain source-aligned', () => {
  const finalTotal = subjects.reduce((sum, subject) => sum + Number.parseInt(subject.final, 10), 0);
  assert.equal(finalTotal, 471);
  assert.equal(Math.round((finalTotal / 600) * 100), 79);
});

test('Hindi source-issued MED exception is preserved', () => {
  const hindi = subjects.find(subject => subject.name === 'Hindi');
  assert.equal(hindi.midterm.mark, 'MED');
  assert.equal(hindi.midterm.points, 'MED');
  assert.equal(hindi.final, '80/100');
});

test('individual assessment grade statuses follow the portal grade policy', () => {
  assert.deepEqual(getAssessmentGradeStatus('fa1'), { grade: 'A', detail: '80% — calculated using the portal grade scale.' });
  assert.deepEqual(getAssessmentGradeStatus('fa2'), { grade: 'A', detail: '82.5% — calculated using the portal grade scale.' });
  assert.deepEqual(getAssessmentGradeStatus('annual'), { grade: 'B+', detail: '71.2% — calculated using the portal grade scale.' });
  assert.deepEqual(getAssessmentGradeStatus('midterm'), { grade: 'Incomplete', detail: 'Hindi is recorded as MED; no overall percentage or grade is calculated.' });
});

test('all report selections render their own status, total and grade', () => {
  const { cards, elements } = createApplicationHarness();
  for (const key of Object.keys(reports)) {
    cards.find(card => card.dataset.report === key).dispatch('click');
    assert.equal(elements['#report-title'].textContent, reports[key].title);
    assert.match(elements['#report-status'].innerHTML, new RegExp(reports[key].status));
    if (key === 'final') {
      assert.match(elements['#summary-grid'].innerHTML, /471 \/ 600/);
    } else {
      assert.match(elements['#summary-grid'].innerHTML, new RegExp(reports[key].total.replace('/', '\\/')));
      assert.match(elements['#summary-grid'].innerHTML, new RegExp(getAssessmentGradeStatus(key).grade));
    }
  }
});

test('selector keyboard navigation updates selection and URL state', () => {
  const { cards, elements, window } = createApplicationHarness();
  let prevented = false;
  elements['.report-card-grid'].dispatch('keydown', { key: 'Home', preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(elements['#report-title'].textContent, 'FA-1 Report');
  assert.equal(window.location.hash, '#report=fa1');
  elements['.report-card-grid'].dispatch('keydown', { key: 'End', preventDefault() {} });
  assert.equal(elements['#report-title'].textContent, 'Final Year Report');
  assert.equal(cards.at(-1).attributes['aria-selected'], 'true');
  assert.equal(cards.at(-1).tabIndex, 0);
});

test('URL hash selects a report on load and in browser navigation', () => {
  const { elements, window, windowListeners } = createApplicationHarness('#report=annual');
  assert.equal(elements['#report-title'].textContent, 'Annual Report');
  window.location.hash = '#report=midterm';
  windowListeners.hashchange();
  assert.equal(elements['#report-title'].textContent, 'Mid-Term Report');
  assert.match(elements['#data-notice'].textContent, /Hindi Mid-Term is recorded as MED/);
});
