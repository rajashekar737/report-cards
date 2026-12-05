const subjects = [
  { name: 'Telugu', fa1: { mark: '15/20', points: '8.00/10', grade: 'B+' }, fa2: { mark: '16/20', points: '8.00/10', grade: 'A' }, midterm: { mark: '41/50', points: '33.00/40', grade: 'A' }, annual: { mark: '66/100', points: '27.00/40', grade: 'B' }, final: '76/100', percent: 76, remarks: 'Very Good' },
  { name: 'Hindi', fa1: { mark: '14/20', points: '7.00/10', grade: 'B+' }, fa2: { mark: '17/20', points: '9.00/10', grade: 'A' }, midterm: { mark: 'MED', points: 'MED', grade: '-' }, annual: { mark: '79/100', points: '32.00/40', grade: 'B+' }, final: '80/100', percent: 80, remarks: 'Excellent' },
  { name: 'English', fa1: { mark: '18/20', points: '9.00/10', grade: 'A' }, fa2: { mark: '19/20', points: '10.00/10', grade: 'A+' }, midterm: { mark: '46/50', points: '37.00/40', grade: 'A+' }, annual: { mark: '73/100', points: '30.00/40', grade: 'B+' }, final: '86/100', percent: 86, remarks: 'Excellent' },
  { name: 'Science', fa1: { mark: '15/20', points: '8.00/10', grade: 'B+' }, fa2: { mark: '18/20', points: '9.00/10', grade: 'A+' }, midterm: { mark: '43/50', points: '35.00/40', grade: 'A' }, annual: { mark: '70/100', points: '28.00/40', grade: 'B+' }, final: '80/100', percent: 80, remarks: 'Excellent' },
  { name: 'Social Science', fa1: { mark: '16/20', points: '8.00/10', grade: 'A' }, fa2: { mark: '14/20', points: '7.00/10', grade: 'B+' }, midterm: { mark: '35/50', points: '28.00/40', grade: 'B+' }, annual: { mark: '71/100', points: '29.00/40', grade: 'B+' }, final: '72/100', percent: 72, remarks: 'Very Good' },
  { name: 'Mathematics', fa1: { mark: '18/20', points: '9.00/10', grade: 'A+' }, fa2: { mark: '15/20', points: '8.00/10', grade: 'B+' }, midterm: { mark: '39/50', points: '32.00/40', grade: 'B+' }, annual: { mark: '68/100', points: '28.00/40', grade: 'B' }, final: '77/100', percent: 77, remarks: 'Very Good' }
];

const reports = {
  fa1: { title: 'FA-1 Report', eyebrow: 'FORMATIVE ASSESSMENT 01', subtitle: 'Subject-wise FA-1 marks, points and grades.', weightage: '10% WEIGHTAGE', key: 'fa1', total: '96/120', totalLabel: 'Marks obtained', grade: 'Source does not state an overall FA-1 grade', status: 'FA-1 report available', headers: ['Subject', 'Marks', 'Weighted points', 'Grade'] },
  fa2: { title: 'FA-2 Report', eyebrow: 'FORMATIVE ASSESSMENT 02', subtitle: 'Subject-wise FA-2 marks, points and grades.', weightage: '10% WEIGHTAGE', key: 'fa2', total: '99/120', totalLabel: 'Marks obtained', grade: 'Source does not state an overall FA-2 grade', status: 'FA-2 report available', headers: ['Subject', 'Marks', 'Weighted points', 'Grade'] },
  midterm: { title: 'Mid-Term Report', eyebrow: 'TERM ASSESSMENT', subtitle: 'Subject-wise Mid-Term marks, points and grades.', weightage: '40% WEIGHTAGE', key: 'midterm', total: '204/250*', totalLabel: 'Numeric marks shown', grade: 'Hindi recorded as MED', status: 'Mid-Term report available', headers: ['Subject', 'Marks', 'Weighted points', 'Grade'] },
  annual: { title: 'Annual Report', eyebrow: 'ANNUAL ASSESSMENT', subtitle: 'Subject-wise Annual marks, points and grades.', weightage: '40% WEIGHTAGE', key: 'annual', total: '427/600', totalLabel: 'Annual marks total as listed in source', grade: 'Individual subject grades shown', status: 'Annual report available', headers: ['Subject', 'Marks', 'Weighted points', 'Grade'] },
  final: { title: 'Final Year Report', eyebrow: 'CONSOLIDATED RESULT', subtitle: 'Academic performance across FA-1, FA-2, Mid-Term and Annual assessments.', weightage: 'FINAL REPORT', key: 'final', total: '471/600', totalLabel: 'Overall marks', grade: 'B+', status: 'Final result published', headers: ['Subject', 'FA-1', 'FA-1 points', 'Grade', 'FA-2', 'FA-2 points', 'Grade', 'Mid-Term', 'Mid-Term points', 'Grade', 'Annual', 'Annual points', 'Grade', 'Final', 'Remarks'] }
};

const assessmentGradePolicy = [
  { grade: 'A+', minimum: 90 },
  { grade: 'A', minimum: 80 },
  { grade: 'B+', minimum: 70 },
  { grade: 'B', minimum: 60 },
  { grade: 'C', minimum: 50 },
  { grade: 'D', minimum: 0 }
];

function getAssessmentGradeStatus(key) {
  if (key === 'midterm') {
    return {
      grade: 'Incomplete',
      detail: 'Hindi is recorded as MED; no overall percentage or grade is calculated.'
    };
  }
  const denominator = { fa1: 120, fa2: 120, annual: 600 }[key];
  const marks = subjects.reduce((sum, subject) => sum + Number.parseInt(subject[key].mark, 10), 0);
  const percentage = (marks / denominator) * 100;
  const grade = assessmentGradePolicy.find(band => percentage >= band.minimum).grade;
  const formattedPercentage = Number.isInteger(percentage) ? `${percentage}%` : `${percentage.toFixed(1)}%`;
  return {
    grade,
    detail: `${formattedPercentage} — calculated using the portal grade scale.`
  };
}

function validateReportData() {
  const errors = [];
  const expectedTotals = { fa1: 96, fa2: 99, midterm: 204, annual: 427, final: 471 };
  for (const [key, expected] of Object.entries(expectedTotals)) {
    const total = key === 'final'
      ? subjects.reduce((sum, subject) => sum + Number.parseInt(subject.final, 10), 0)
      : subjects.reduce((sum, subject) => {
          const mark = subject[key].mark;
          return sum + (mark === 'MED' ? 0 : Number.parseInt(mark, 10));
        }, 0);
    if (total !== expected) errors.push(`${key} total is ${total}, expected ${expected}.`);
  }
  if (Math.round((471 / 600) * 100) !== 79) errors.push('Final percentage does not round to 79%.');
  const hindi = subjects.find(subject => subject.name === 'Hindi');
  if (!hindi || hindi.midterm.mark !== 'MED' || hindi.final !== '80/100') {
    errors.push('Hindi source-issued MED/final-mark exception has changed.');
  }
  for (const subject of subjects.filter(subject => subject.name !== 'Hindi')) {
    const points = ['fa1', 'fa2', 'midterm', 'annual']
      .reduce((sum, key) => sum + Number.parseFloat(subject[key].points), 0);
    if (points !== Number.parseInt(subject.final, 10)) {
      errors.push(`${subject.name} final mark does not match displayed weighted points.`);
    }
  }
  return errors;
}

if (typeof document !== 'undefined') {
  const summary = document.querySelector('#summary-grid');
  const table = document.querySelector('#marks-table');
  const finalStrip = document.querySelector('#final-result-strip');
  const mobileFinalList = document.querySelector('#mobile-final-list');
  const dataNotice = document.querySelector('#data-notice');
  const reportView = document.querySelector('#report-view');
  const reportCards = [...document.querySelectorAll('[data-report]')];
  let activeReport = 'final';

  function renderSummary(report, key) {
  if (key === 'final') {
    summary.innerHTML = `
      <article class="summary-tile primary"><span>Overall percentage</span><strong>79%</strong></article>
      <article class="summary-tile"><span>Overall grade</span><strong>B+</strong></article>
      <article class="summary-tile"><span>Total marks</span><strong>471 / 600</strong></article>`;
    return;
  }
    const marks = subjects.map(s => s[key].mark).filter(v => v !== 'MED');
    const gradeStatus = getAssessmentGradeStatus(key);
    summary.innerHTML = `
      <article class="summary-tile primary"><span>${report.totalLabel}</span><strong>${report.total}</strong></article>
      <article class="summary-tile"><span>Weightage</span><strong>${report.weightage.replace(' WEIGHTAGE','')}</strong></article>
      <article class="summary-tile"><span>Overall grade / status</span><strong class="summary-detail">${gradeStatus.grade}</strong><small>${gradeStatus.detail}</small></article>
      <article class="summary-tile"><span>Recorded entries</span><strong>${marks.length} / 6</strong></article>`;
}

  function renderTable(key, report) {
  const thead = table.querySelector('thead');
  const tbody = table.querySelector('tbody');
  thead.innerHTML = `<tr>${report.headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr>`;
  if (key === 'final') {
    tbody.innerHTML = subjects.map(s => `<tr>
      <th scope="row">${s.name}</th>
      <td>${s.fa1.mark}</td><td>${s.fa1.points}</td><td>${s.fa1.grade}</td>
      <td>${s.fa2.mark}</td><td>${s.fa2.points}</td><td>${s.fa2.grade}</td>
      <td>${s.midterm.mark}</td><td>${s.midterm.points}</td><td>${s.midterm.grade}</td>
      <td>${s.annual.mark}</td><td>${s.annual.points}</td><td>${s.annual.grade}</td>
      <td><strong>${s.final}</strong></td><td>${s.remarks}</td>
    </tr>`).join('') + `<tr class="total-row"><th scope="row">Total</th><td colspan="12">Consolidated weighted result</td><td><strong>471/600 · 79% · B+</strong></td><td>PASS</td></tr>`;
  } else {
    tbody.innerHTML = subjects.map(s => {
      const a = s[key];
      return `<tr><th scope="row">${s.name}</th><td>${a.mark}</td><td>${a.points}</td><td>${a.grade}</td></tr>`;
    }).join('');
  }
}

  function renderMobileFinalList(key) {
    if (key !== 'final') {
      mobileFinalList.hidden = true;
      mobileFinalList.innerHTML = '';
      return;
    }
    mobileFinalList.hidden = false;
    mobileFinalList.innerHTML = subjects.map(subject => `
      <article class="mobile-subject-card">
        <div><h3>${subject.name}</h3><span>Final mark</span></div>
        <strong>${subject.final}</strong>
        <dl>
          <div><dt>FA-1</dt><dd>${subject.fa1.points}</dd></div>
          <div><dt>FA-2</dt><dd>${subject.fa2.points}</dd></div>
          <div><dt>Mid-Term</dt><dd>${subject.midterm.points}</dd></div>
          <div><dt>Annual</dt><dd>${subject.annual.points}</dd></div>
        </dl>
      </article>`).join('');
  }

  function renderDataNotice(key) {
    const showNotice = key === 'final' || key === 'midterm';
    dataNotice.hidden = !showNotice;
    dataNotice.textContent = showNotice
      ? 'Hindi Mid-Term is recorded as MED in the supplied source. Hindi’s Final mark of 80/100 is source-issued; its visible weighted components therefore do not fully reconcile.'
      : '';
  }

  function setReportUrl(key) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#report=${key}`);
  }

  function selectReport(key, { updateUrl = true, focus = false } = {}) {
    if (!reports[key]) return;
  activeReport = key;
  const report = reports[key];
    reportCards.forEach(card => {
    const selected = card.dataset.report === key;
    card.classList.toggle('selected', selected);
      card.setAttribute('aria-selected', String(selected));
      card.tabIndex = selected ? 0 : -1;
  });
  document.querySelector('#report-eyebrow').textContent = report.eyebrow;
  document.querySelector('#report-title').textContent = report.title;
  document.querySelector('#report-subtitle').textContent = report.subtitle;
  document.querySelector('#report-weightage').textContent = report.weightage;
  document.querySelector('#table-caption').textContent = key === 'final'
    ? 'All four assessment components, weighted points, final marks and remarks.'
    : `${report.title} marks, weighted points and grades as listed in the consolidated source report.`;
  renderSummary(report, key);
  renderTable(key, report);
    renderMobileFinalList(key);
    renderDataNotice(key);
  finalStrip.hidden = key !== 'final';
    reportView.classList.toggle('is-final', key === 'final');
    document.querySelector('#report-status').innerHTML = `<i aria-hidden="true"></i> ${report.status}`;
    if (updateUrl) setReportUrl(key);
    if (focus) reportCards.find(card => card.dataset.report === key)?.focus();
}

  reportCards.forEach(card => card.addEventListener('click', () => selectReport(card.dataset.report)));
  document.querySelector('.report-card-grid').addEventListener('keydown', event => {
    const keys = Object.keys(reports);
    const index = keys.indexOf(activeReport);
    const nextByKey = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: -index, End: keys.length - 1 - index };
    if (!(event.key in nextByKey)) return;
    event.preventDefault();
    const nextIndex = (index + nextByKey[event.key] + keys.length) % keys.length;
    selectReport(keys[nextIndex], { focus: true });
  });
  window.addEventListener('hashchange', () => {
    const requested = new URLSearchParams(window.location.hash.slice(1)).get('report');
    if (requested && reports[requested]) selectReport(requested, { updateUrl: false });
  });
  document.querySelector('#print-report').addEventListener('click', () => window.print());
  const requestedReport = new URLSearchParams(window.location.hash.slice(1)).get('report');
  selectReport(reports[requestedReport] ? requestedReport : activeReport, { updateUrl: !requestedReport });
}

const validationErrors = validateReportData();
if (validationErrors.length) console.error('Parent report data validation failed:', validationErrors);
else console.info('Parent report data validation passed.');

if (typeof module !== 'undefined') module.exports = { subjects, reports, assessmentGradePolicy, getAssessmentGradeStatus, validateReportData };
