import { WEEKDAYS, TASKS_BY_DAY, TASK_CATEGORIES } from './app-data.js';
import { initMorningRoutine, openMorningRoutine, syncMorningRoutineRoute } from './morning-routine.js';
import { initAnchor } from './anchor.js';
import { loadWeather } from './weather.js';

const TASK_VIEWS = new Map([
  ['Poranne rozciąganie', openMorningRoutine],
]);
const STORAGE_KEY = 'rytm-completions-v2';
const DEV_DATE_KEY = 'rytm-dev-date';
const isLocalDevelopment = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
let screenWakeLock = null;
let screenWakeLockRequest = null;
let screenWakeLockEnabled = false;
let today = getEffectiveDate();
let todayKey = dateKey(today);
let dayIndex = getDayIndex(today);
let activeTask = null;
let completions = readCompletions();

function getEffectiveDate() {
  const savedDate = isLocalDevelopment ? localStorage.getItem(DEV_DATE_KEY) : null;
  if (savedDate && /^\d{4}-\d{2}-\d{2}$/.test(savedDate)) {
    const [year, month, day] = savedDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) return date;
  }
  return new Date();
}
function getDayIndex(date) { return (date.getDay() + 6) % 7; }
function setEffectiveDate(dateValue) {
  if (dateValue) localStorage.setItem(DEV_DATE_KEY, dateValue);
  else localStorage.removeItem(DEV_DATE_KEY);
  today = getEffectiveDate();
  todayKey = dateKey(today);
  dayIndex = getDayIndex(today);
  render();
}

async function keepScreenAwake() {
  if (!screenWakeLockEnabled || !('wakeLock' in navigator) || document.visibilityState !== 'visible' || screenWakeLock || screenWakeLockRequest) return;
  screenWakeLockRequest = true;
  try {
    const wakeLock = await navigator.wakeLock.request('screen');
    screenWakeLock = wakeLock;
    wakeLock.addEventListener('release', () => {
      if (screenWakeLock === wakeLock) screenWakeLock = null;
    });
  } catch { /* Wake Lock is unavailable or the browser denied the request. */ }
  finally { screenWakeLockRequest = null; }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') keepScreenAwake();
});
function enableScreenWakeLock() {
  screenWakeLockEnabled = true;
  keepScreenAwake();
  document.removeEventListener('pointerdown', enableScreenWakeLock);
  document.removeEventListener('keydown', enableScreenWakeLock);
}
document.addEventListener('pointerdown', enableScreenWakeLock, { passive: true });
document.addEventListener('keydown', enableScreenWakeLock);

function readCompletions() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
}
function saveCompletions() { localStorage.setItem(STORAGE_KEY, JSON.stringify(completions)); }
function dateKey(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
function isComplete(dateKeyValue, taskIndex) { return Boolean(completions[dateKeyValue]?.includes(taskIndex)); }
function hasProgress(date) { return (completions[dateKey(date)] || []).length > 0; }
function render() {
  const tasks = TASKS_BY_DAY[dayIndex];
  const todayLabel = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long' }).format(today);
  document.querySelector('#today-heading').textContent = WEEKDAYS[dayIndex];
  document.querySelector('#today-date').textContent = todayLabel;
  const devDateControls = document.querySelector('#dev-date-controls');
  devDateControls.hidden = !isLocalDevelopment;
  if (isLocalDevelopment) document.querySelector('#dev-date').value = localStorage.getItem(DEV_DATE_KEY) || dateKey(new Date());

  const host = document.querySelector('#today-tasks');
  host.replaceChildren();
  TASK_CATEGORIES.forEach(category => {
    const categoryTasks = tasks.map((task, index) => ({ task, index })).filter(({ task }) => category.tasks.includes(task));
    if (!categoryTasks.length) return;
    const group = document.createElement('section');
    group.className = 'task-category';
    const heading = document.createElement('h3');
    heading.className = 'task-category-heading';
    heading.textContent = category.title;
    const tiles = document.createElement('div');
    tiles.className = 'task-category-tiles';
    categoryTasks.forEach(({ task, index }, categoryIndex) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `task-tile${isComplete(todayKey, index) ? ' done' : ''}`;
      tile.setAttribute('aria-label', `${task}, ${isComplete(todayKey, index) ? 'wykonane' : 'do zrobienia'}`);
      const check = document.createElement('span');
      check.className = 'task-check';
      check.textContent = isComplete(todayKey, index) ? '✓' : String(categoryIndex + 1).padStart(2, '0');
      const label = document.createElement('span');
      label.className = 'task-name';
      label.textContent = task;
      const dot = document.createElement('span');
      dot.className = 'task-dot';
      tile.append(check, label, dot);
      tile.addEventListener('click', () => (TASK_VIEWS.get(task) || (() => openTask(index, task)))());
      tiles.append(tile);
    });
    group.append(heading, tiles);
    host.append(group);
  });

  const count = tasks.length;
  const completed = tasks.filter((_, index) => isComplete(todayKey, index)).length;
  const pct = Math.round(completed / count * 100);
  document.querySelector('#today-fraction').textContent = `${completed} z ${count}`;
  document.querySelector('#today-percent').textContent = `${pct}%`;
  document.querySelector('#today-progress-fill').style.width = `${pct}%`;
  document.querySelector('#today-progressbar').setAttribute('aria-valuenow', pct);
  document.querySelector('#progress-note').textContent = pct === 100 ? 'Pięknie! Dzisiejszy plan jest gotowy.' : completed ? 'Dobry kierunek — każdy krok się liczy.' : 'Wybierz mały krok na dobry początek.';
  const streak = calculateStreak();
  document.querySelector('#streak-count').textContent = streak;
  document.querySelector('#streak-note').textContent = streak === 0 ? 'Zacznij dziś budować swój rytm.' : streak === 1 ? 'Świetny początek — wróć jutro!' : 'Piękny rytm. Tak trzymaj!';
}
function calculateStreak() {
  let date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!hasProgress(date)) date.setDate(date.getDate() - 1);
  let total = 0;
  while (hasProgress(date)) { total++; date.setDate(date.getDate() - 1); }
  return total;
}
function openTask(index, name) {
  activeTask = { dateKey: todayKey, index };
  document.querySelector('#dialog-day').textContent = WEEKDAYS[dayIndex];
  document.querySelector('#dialog-title').textContent = name;
  const isPetCareTask = name === 'Odkłaczanie' || name === 'Pazurki';
  document.querySelector('.dialog-description').textContent = name === 'Odkłaczanie'
    ? 'Czas podać Esce odkłaczacz — pół łyżeczki.'
    : name === 'Pazurki'
      ? 'Czas obciąć Esce szpony.'
      : 'Tutaj pojawi się Twoja lista kroków do wykonania.';
  document.querySelector('.empty-steps').hidden = isPetCareTask;
  document.querySelector('#dialog-done').innerHTML = isComplete(todayKey, index) ? 'Oznacz jako niewykonane <span>↶</span>' : 'Oznacz jako zrobione <span>✓</span>';
  document.querySelector('#task-dialog').showModal();
}
document.querySelector('#dialog-done').addEventListener('click', () => {
  if (!activeTask) return;
  const existing = completions[activeTask.dateKey] || [];
  completions[activeTask.dateKey] = existing.includes(activeTask.index) ? existing.filter(item => item !== activeTask.index) : [...existing, activeTask.index];
  if (!completions[activeTask.dateKey].length) delete completions[activeTask.dateKey];
  saveCompletions();
  document.querySelector('#task-dialog').close();
  render();
});
function completeMorningRoutine() {
  const taskIndex = TASKS_BY_DAY[dayIndex].indexOf('Poranne rozciąganie');
  if (taskIndex < 0) return;
  const existing = completions[todayKey] || [];
  if (!existing.includes(taskIndex)) {
    completions[todayKey] = [...existing, taskIndex];
    saveCompletions();
  }
  render();
}

const installButton = document.querySelector('#install-button');
const appInfoDialog = document.querySelector('#app-info-dialog');
if (isLocalDevelopment) {
  document.querySelector('#dev-date').addEventListener('change', event => setEffectiveDate(event.target.value));
  document.querySelector('#dev-date-reset').addEventListener('click', () => setEffectiveDate(''));
}
document.querySelector('#open-app-info').addEventListener('click', () => appInfoDialog.showModal());
let installPrompt;
window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; installButton.hidden = false; });
installButton.addEventListener('click', async () => { if (!installPrompt) return; installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; installButton.hidden = true; });
window.addEventListener('appinstalled', () => { installButton.hidden = true; });
if ('serviceWorker' in navigator) {
  if (isLocalDevelopment) {
    navigator.serviceWorker.getRegistrations()
      .then(registrations => Promise.all(registrations.map(registration => registration.unregister())))
      .catch(() => {});
    if ('caches' in window) {
      caches.keys()
        .then(keys => Promise.all(keys.filter(key => key.startsWith('rytm-shell-')).map(key => caches.delete(key))))
        .catch(() => {});
    }
  } else if (location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

initMorningRoutine(completeMorningRoutine);
initAnchor();
render();
syncMorningRoutineRoute();
loadWeather();


