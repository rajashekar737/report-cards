const subjects = [
  { name: 'Telugu', fa1: { mark: '15/20', points: '8.00/10', grade: 'B+' }, fa2: { mark: '16/20', points: '8.00/10', grade: 'A' }, midterm: { mark: '41/50', points: '33.00/40', grade: 'A' }, annual: { mark: '66/100', points: '27.00/40', grade: 'B' }, final: '76/100', percent: 76, remarks: 'Very Good' },
  { name: 'Hindi', fa1: { mark: '14/20', points: '7.00/10', grade: 'B+' }, fa2: { mark: '17/20', points: '9.00/10', grade: 'A' }, midterm: { mark: 'MED', points: 'MED', grade: '-' }, annual: { mark: '79/100', points: '32.00/40', grade: 'B+' }, final: '80/100', percent: 80, remarks: 'Excellent' },
  { name: 'English', fa1: { mark: '18/20', points: '9.00/10', grade: 'A' }, fa2: { mark: '19/20', points: '10.00/10', grade: 'A+' }, midterm: { mark: '46/50', points: '37.00/40', grade: 'A+' }, annual: { mark: '73/100', points: '30.00/40', grade: 'B+' }, final: '86/100', percent: 86, remarks: 'Excellent' },
  { name: 'Science', fa1: { mark: '15/20', points: '8.00/10', grade: 'B+' }, fa2: { mark: '18/20', points: '9.00/10', grade: 'A+' }, midterm: { mark: '43/50', points: '35.00/40', grade: 'A' }, annual: { mark: '70/100', points: '28.00/40', grade: 'B+' }, final: '80/100', percent: 80, remarks: 'Excellent' },
  { name: 'Social Science', fa1: { mark: '16/20', points: '8.00/10', grade: 'A' }, fa2: { mark: '14/20', points: '7.00/10', grade: 'B+' }, midterm: { mark: '35/50', points: '28.00/40', grade: 'B+' }, annual: { mark: '71/100', points: '29.00/40', grade: 'B+' }, final: '72/100', percent: 72, remarks: 'Very Good' },
  { name: 'Mathematics', fa1: { mark: '18/20', points: '9.00/10', grade: 'A+' }, fa2: { mark: '15/20', points: '8.00/10', grade: 'B+' }, midterm: { mark: '39/50', points: '32.00/40', grade: 'B+' }, annual: { mark: '68/100', points: '28.00/40', grade: 'B' }, final: '77/100', percent: 77, remarks: 'Very Good' }
];

const reports = {
  fa1: { title: 'FA-1 Report', eyebrow: 'FORMATIVE ASSESSMENT 01', subtitle: 'Subject-wise FA-1 marks, points and grades.', weightage: '10% WEIGHTAGE', key: 'fa1', total: '96/120', totalLabel: 'Marks obtained', grade: 'Source does not state an overall FA-1 grade', headers: ['Subject', 'Marks', 'Weighted points', 'Grade'] },
  fa2: { title: 'FA-2 Report', eyebrow: 'FORMATIVE ASSESSMENT 02', subtitle: 'Subject-wise FA-2 marks, points and grades.', weightage: '10% WEIGHTAGE', key: 'fa2', total: '99/120', totalLabel: 'Marks obtained', grade: 'Source does not state an overall FA-2 grade', headers: ['Subject', 'Marks', 'Weighted points', 'Grade'] },
  midterm: { title: 'Mid-Term Report', eyebrow: 'TERM ASSESSMENT', subtitle: 'Subject-wise Mid-Term marks, points and grades.', weightage: '40% WEIGHTAGE', key: 'midterm', total: '204/250*', totalLabel: 'Numeric marks shown', grade: 'Hindi recorded as MED', headers: ['Subject', 'Marks', 'Weighted points', 'Grade'] },
  annual: { title: 'Annual Report', eyebrow: 'ANNUAL ASSESSMENT', subtitle: 'Subject-wise Annual marks, points and grades.', weightage: '40% WEIGHTAGE', key: 'annual', total: '427/600', totalLabel: 'Annual marks total as listed in source', grade: 'Individual subject grades shown', headers: ['Subject', 'Marks', 'Weighted points', 'Grade'] },
  final: { title: 'Final Year Report', eyebrow: 'CONSOLIDATED RESULT', subtitle: 'Academic performance across FA-1, FA-2, Mid-Term and Annual assessments.', weightage: 'FINAL REPORT', key: 'final', total: '471/600', totalLabel: 'Overall marks', grade: 'B+', headers: ['Subject', 'FA-1', 'FA-1 points', 'Grade', 'FA-2', 'FA-2 points', 'Grade', 'Mid-Term', 'Mid-Term points', 'Grade', 'Annual', 'Annual points', 'Grade', 'Final', 'Remarks'] }
};

const summary = document.querySelector('#summary-grid');
const table = document.querySelector('#marks-table');
const finalStrip = document.querySelector('#final-result-strip');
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
  summary.innerHTML = `
    <article class="summary-tile primary"><span>Assessment</span><strong>${report.title}</strong></article>
    <article class="summary-tile"><span>Weightage</span><strong>${report.weightage.replace(' WEIGHTAGE','')}</strong></article>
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

function selectReport(key) {
  activeReport = key;
  const report = reports[key];
  document.querySelectorAll('[data-report]').forEach(card => {
    const selected = card.dataset.report === key;
    card.classList.toggle('selected', selected);
    card.setAttribute('aria-pressed', String(selected));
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
  finalStrip.hidden = key !== 'final';
  document.querySelector('#report-status').innerHTML = '<i aria-hidden="true"></i> Final result published';
  document.querySelector('#download-report').disabled = true;
  document.querySelector('#download-report').title = 'A matching PDF for this selected report has not been supplied.';
}

document.querySelectorAll('[data-report]').forEach(card => card.addEventListener('click', () => selectReport(card.dataset.report)));
document.querySelector('#print-report').addEventListener('click', () => window.print());
document.querySelector('#download-report').addEventListener('click', () => window.print());
selectReport(activeReport);
