const subjects = [
  { name: 'Telugu', mark: 66, weighted: 27 },
  { name: 'Hindi', mark: 79, weighted: 32 },
  { name: 'English', mark: 73, weighted: 30 },
  { name: 'Science', mark: 70, weighted: 28 },
  { name: 'Social Science', mark: 71, weighted: 29 },
  { name: 'Mathematics', mark: 68, weighted: 28 }
];

const overviewContainer = document.querySelector('#overview-subjects');
const subjectsContainer = document.querySelector('#all-subjects');

function subjectLine(subject) {
  return `
    <article class="subject-line">
      <div class="subject-line-head">
        <span>${subject.name}</span>
        <span>${subject.mark}<small>/100</small></span>
      </div>
      <div class="thin-track" role="progressbar" aria-label="${subject.name} marks" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${subject.mark}">
        <span style="width:${subject.mark}%"></span>
      </div>
    </article>`;
}

function subjectCard(subject) {
  return `
    <article class="subject-card">
      <div class="subject-card-top">
        <h3>${subject.name}</h3>
      </div>
      <div class="subject-score"><strong>${subject.mark}</strong><span>/ 100 marks</span></div>
      <div class="thin-track" role="progressbar" aria-label="${subject.name} marks" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${subject.mark}">
        <span style="width:${subject.mark}%"></span>
      </div>
      <div class="subject-meta"><span>Annual assessment</span><strong>${subject.mark}%</strong></div>
      <div class="weighted-row"><span>Weighted points</span><strong>${subject.weighted} / 40</strong></div>
    </article>`;
}

overviewContainer.innerHTML = subjects.map(subjectLine).join('');
subjectsContainer.innerHTML = subjects.map(subjectCard).join('');

function activate(tabName, focusTab = false) {
  document.querySelectorAll('.tab').forEach((button) => {
    const selected = button.dataset.tab === tabName;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    if (selected && focusTab) button.focus();
  });

  document.querySelectorAll('.panel').forEach((panel) => {
    const selected = panel.id === tabName;
    panel.classList.toggle('active-panel', selected);
    panel.hidden = !selected;
  });
}

document.querySelectorAll('.tab').forEach((button, index, buttons) => {
  button.addEventListener('click', () => activate(button.dataset.tab));

  button.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % buttons.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + buttons.length) % buttons.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = buttons.length - 1;
    activate(buttons[nextIndex].dataset.tab, true);
  });
});

document.querySelectorAll('[data-goto]').forEach((button) => {
  button.addEventListener('click', () => {
    activate(button.dataset.goto);
    document.querySelector('#tab-subjects').focus();
  });
});

document.querySelector('#print-report').addEventListener('click', () => window.print());
