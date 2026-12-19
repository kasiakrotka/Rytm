const ANCHOR_STEPS = [
  { title: 'Co się dzieje?', prompt: 'Gdzie jesteś i co robisz?', placeholder: 'Opisz krótko sytuację…' },
  { title: 'Co czujesz?', prompt: 'Jakie emocje Ci teraz towarzyszą?', placeholder: 'Na przykład: niepokój, złość, smutek, ulga…' },
  { title: 'Co zauważasz w ciele?', prompt: 'Jakie odczucia fizyczne teraz czujesz?', placeholder: 'Na przykład: napięte ramiona, ścisk w brzuchu…' },
  { title: 'Jakie myśli Ci towarzyszą?', prompt: 'Zapisz je tak, jak się pojawiają.', placeholder: 'Możesz zapisać wszystko, co przychodzi Ci do głowy…' },
  { title: 'Czego potrzebujesz?', prompt: 'Co może poprawić Ci humor? Jak możesz teraz o siebie zadbać?', placeholder: 'Zastanów się, czego potrzebujesz w tej chwili…' },
  { title: 'Jaki mały krok możesz zrobić?', prompt: 'Co konkretnie pomoże Ci zadbać o siebie teraz?', placeholder: 'Wybierz coś małego i możliwego do zrobienia…' },
];
let anchorStep = 0;
let anchorAnswers = Array(ANCHOR_STEPS.length).fill('');
let anchorSources = { present: false, pastOrFuture: false };
const anchorDialog = document.querySelector('#anchor-dialog');
const anchorContent = document.querySelector('#anchor-content');

function getAnchorSourceSummary() {
  const selected = [];
  if (anchorSources.present) selected.push('To, co dzieje się tu i teraz');
  if (anchorSources.pastOrFuture) selected.push('Myśli o przyszłości lub przeszłości');
  return selected.join(' oraz ');
}

function renderAnchor() {
  anchorContent.replaceChildren();
  const isCompleteScreen = anchorStep === 7;
  const top = document.createElement('div');
  top.className = 'anchor-topline';
  const kicker = document.createElement('p');
  kicker.className = 'eyebrow';
  kicker.textContent = 'KOTWICA UWAŻNOŚCI';
  top.append(kicker);
  if (!isCompleteScreen) {
    const counter = document.createElement('span');
    counter.textContent = `KROK ${anchorStep + 1} Z 7`;
    top.append(counter);
  }
  anchorContent.append(top);

  const progress = document.createElement('div');
  progress.className = 'anchor-progress';
  const progressFill = document.createElement('span');
  progressFill.style.width = `${isCompleteScreen ? 100 : ((anchorStep + 1) / 7) * 100}%`;
  progress.append(progressFill);
  anchorContent.append(progress);

  if (anchorStep === 4) {
    const summary = document.createElement('section');
    summary.className = 'anchor-summary';
    const summaryTitle = document.createElement('h3');
    summaryTitle.textContent = 'To, co już zauważyłaś';
    summary.append(summaryTitle);
    ANCHOR_STEPS.slice(0, 4).forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'anchor-summary-row';
      const label = document.createElement('strong');
      label.textContent = item.title;
      const answer = document.createElement('p');
      answer.textContent = anchorAnswers[index].trim() || 'Nie wpisano odpowiedzi';
      row.append(label, answer);
      summary.append(row);
    });
    anchorContent.append(summary);
  }

  if (isCompleteScreen) {
    const complete = document.createElement('section');
    complete.className = 'anchor-finish';
    const symbol = document.createElement('div');
    symbol.className = 'anchor-finish-symbol';
    symbol.textContent = '✓';
    const title = document.createElement('h2');
    title.id = 'anchor-title';
    title.textContent = 'Dobra robota. Zatrzymałaś się i zadbałaś o siebie.';
    const summary = document.createElement('section');
    summary.className = 'anchor-finish-summary';
    const summaryRows = [
      ['Czego potrzebuję', anchorAnswers[4]],
      ['Mój mały krok', anchorAnswers[5]],
      ['Co może wpływać na moje samopoczucie', getAnchorSourceSummary()],
    ];
    summaryRows.forEach(([labelText, value]) => {
      const row = document.createElement('div');
      row.className = 'anchor-finish-row';
      const label = document.createElement('strong');
      label.textContent = labelText;
      const answer = document.createElement('p');
      answer.textContent = value.trim() || 'Nie wpisano odpowiedzi';
      row.append(label, answer);
      summary.append(row);
    });
    complete.append(symbol, title, summary);
    anchorContent.append(complete);
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'anchor-next';
    close.textContent = 'Gotowe';
    close.addEventListener('click', () => anchorDialog.close());
    anchorContent.append(close);
    return;
  }

  const step = ANCHOR_STEPS[anchorStep] || { title: '', prompt: '', placeholder: '' };
  const title = document.createElement('h2');
  title.id = 'anchor-title';
  title.textContent = anchorStep === 6 ? 'Czy to, jak się czujesz, wynika z tego, co dzieje się tu i teraz?' : step.title;
  const prompt = document.createElement('p');
  prompt.className = 'anchor-prompt';
  prompt.textContent = anchorStep === 6 ? 'A może z myśli na temat przyszłości lub przeszłości? Zastanów się chwilę. Możesz zaznaczyć jedną odpowiedź albo obie.' : step.prompt;
  anchorContent.append(title, prompt);

  if (anchorStep === 6) {
    const options = [
      { key: 'present', label: 'To, co dzieje się tu i teraz' },
      { key: 'pastOrFuture', label: 'Myśli o przyszłości lub przeszłości' },
    ];
    const choices = document.createElement('div');
    choices.className = 'anchor-checkboxes';
    options.forEach(option => {
      const choice = document.createElement('label');
      choice.className = 'anchor-checkbox';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = anchorSources[option.key];
      checkbox.addEventListener('change', () => {
        anchorSources[option.key] = checkbox.checked;
        choice.classList.toggle('selected', checkbox.checked);
        next.disabled = !anchorSources.present && !anchorSources.pastOrFuture;
      });
      const text = document.createElement('span');
      text.textContent = option.label;
      if (checkbox.checked) choice.classList.add('selected');
      choice.append(checkbox, text);
      choices.append(choice);
    });
    anchorContent.append(choices);
  } else {
    const answer = document.createElement('textarea');
    answer.className = 'anchor-answer';
    answer.rows = 4;
    answer.placeholder = step.placeholder;
    answer.setAttribute('aria-label', `${step.title} ${step.prompt}`);
    answer.value = anchorAnswers[anchorStep];
    answer.addEventListener('input', () => { anchorAnswers[anchorStep] = answer.value; });
    anchorContent.append(answer);
  }

  const navigation = document.createElement('div');
  navigation.className = 'anchor-navigation';
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'anchor-back';
  back.textContent = 'Wstecz';
  back.disabled = anchorStep === 0;
  back.addEventListener('click', () => { if (anchorStep > 0) { anchorStep--; renderAnchor(); } });
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'anchor-next';
  next.textContent = anchorStep === 6 ? 'Zobacz podsumowanie' : 'Dalej';
  next.disabled = anchorStep === 6 && !anchorSources.present && !anchorSources.pastOrFuture;
  next.addEventListener('click', () => { if (anchorStep < 6) { anchorStep++; renderAnchor(); } else { anchorStep = 7; renderAnchor(); } });
  navigation.append(back, next);
  anchorContent.append(navigation);
}

export function initAnchor() {
  document.querySelector('#open-anchor').addEventListener('click', () => {
    anchorStep = 0;
    anchorAnswers = Array(ANCHOR_STEPS.length).fill('');
    anchorSources = { present: false, pastOrFuture: false };
    renderAnchor();
    anchorDialog.showModal();
  });
  document.querySelector('#anchor-close').addEventListener('click', () => anchorDialog.close());
  anchorDialog.addEventListener('close', () => {
    anchorStep = 0;
    anchorAnswers = Array(ANCHOR_STEPS.length).fill('');
    anchorSources = { present: false, pastOrFuture: false };
  });
}

