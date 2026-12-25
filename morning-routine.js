import { MORNING_EXERCISES, MORNING_ROUTINE_VIDEO, MORNING_ROUTINE_SECONDS, MORNING_ROUTINE_HASH } from './app-data.js';

const appShell = document.querySelector('#app-shell');
const exerciseScreen = document.querySelector('#exercise-screen');
const exerciseContent = document.querySelector('#exercise-content');
let exerciseIndex = 0;
let exerciseState = 'ready';
let exerciseView = 'overview';
let exerciseRemainingMs = 0;
let exerciseTimerId = null;
let exerciseCountdownId = null;
let exerciseIllustrationTimerId = null;
let exerciseFinishTimeoutId = null;
let exerciseCountdownValue = 5;
let exerciseTimerCuedSeconds = new Set();
let exerciseTimerCuedMilestones = new Set();
let exerciseIllustrationFrameIndex = 0;
let exerciseSegmentStarted = 0;
let exerciseSegmentLength = 0;
let exerciseAudioContext = null;

function clearExerciseTimers() {
  if (exerciseTimerId !== null) window.clearInterval(exerciseTimerId);
  if (exerciseCountdownId !== null) window.clearInterval(exerciseCountdownId);
  if (exerciseIllustrationTimerId !== null) window.clearInterval(exerciseIllustrationTimerId);
  if (exerciseFinishTimeoutId !== null) window.clearTimeout(exerciseFinishTimeoutId);
  exerciseTimerId = null;
  exerciseCountdownId = null;
  exerciseIllustrationTimerId = null;
  exerciseFinishTimeoutId = null;
}
export function openMorningRoutine({ updateUrl = true } = {}) {
  if (updateUrl && location.hash !== MORNING_ROUTINE_HASH) {
    history.pushState({ morningRoutine: true }, '', `${location.pathname}${location.search}${MORNING_ROUTINE_HASH}`);
  }
  clearExerciseTimers();
  prepareExerciseAudio();
  exerciseIndex = 0;
  exerciseTimerCuedSeconds = new Set();
  exerciseTimerCuedMilestones = new Set();
  exerciseIllustrationFrameIndex = 0;
  exerciseState = 'ready';
  exerciseView = 'overview';
  exerciseRemainingMs = MORNING_EXERCISES[0].seconds * 1000;
  appShell.hidden = true;
  exerciseScreen.hidden = false;
  renderExerciseScreen();
}
export function closeMorningRoutine() {
  if (location.hash === MORNING_ROUTINE_HASH && history.state?.morningRoutine) {
    history.back();
    return;
  }
  leaveMorningRoutine();
  if (location.hash === MORNING_ROUTINE_HASH) {
    history.replaceState(null, '', `${location.pathname}${location.search}`);
  }
}
function leaveMorningRoutine() {
  clearExerciseTimers();
  if (exerciseAudioContext && exerciseAudioContext.state !== 'closed') exerciseAudioContext.close().catch(() => {});
  exerciseAudioContext = null;
  exerciseState = 'ready';
  exerciseView = 'overview';
  exerciseScreen.hidden = true;
  appShell.hidden = false;
  render();
}
function renderExerciseScreen() {
  if (exerciseView === 'overview') {
    renderMorningOverview();
    return;
  }
  const isComplete = exerciseState === 'complete';
  const countdown = document.querySelector('#exercise-countdown');
  const isInitialCountdown = exerciseState === 'countdown';
  const isTransitionCountdown = ['transition', 'transitionPaused'].includes(exerciseState);
  const isTransitionPaused = exerciseState === 'transitionPaused';
  const countdownNumber = document.querySelector('#countdown-number');
  countdown.hidden = !isInitialCountdown && !isTransitionCountdown;
  countdown.classList.toggle('is-paused', isTransitionPaused);
  countdownNumber.hidden = isTransitionPaused;
  if (isInitialCountdown || isTransitionCountdown) countdownNumber.textContent = exerciseCountdownValue;
  document.querySelector('#countdown-label').textContent = isInitialCountdown
    ? 'PRZYGOTUJ SIĘ DO ĆWICZENIA'
    : isTransitionPaused ? 'ODLICZANIE ZATRZYMANE' : 'NASTĘPNE ĆWICZENIE';
  document.querySelector('#countdown-cancel').textContent = isInitialCountdown
    ? 'Anuluj' : isTransitionPaused ? 'Wznów odliczanie' : 'Pauza';
  document.querySelector('#exercise-header-step').textContent = isComplete ? 'GOTOWE' : `Ćwiczenie ${exerciseIndex + 1} z ${MORNING_EXERCISES.length}`;
  document.querySelector('#exercise-skip').hidden = isComplete;
  exerciseContent.replaceChildren();

  if (isComplete) {
    const finish = document.createElement('div');
    finish.className = 'exercise-finish';
    finish.innerHTML = '<div class="exercise-finish-mark" aria-hidden="true">✓</div><p class="eyebrow">PORANNE ROZCIĄGANIE</p><h1>Świetna robota!</h1><p>Cała sekwencja za Tobą. Zadanie zostało oznaczone jako wykonane.</p>';
    const returnButton = document.createElement('button');
    returnButton.type = 'button';
    returnButton.className = 'exercise-primary';
    returnButton.textContent = 'Wróć do planu';
    returnButton.addEventListener('click', closeMorningRoutine);
    finish.append(returnButton);
    exerciseContent.append(finish);
    return;
  }

  const exercise = MORNING_EXERCISES[exerciseIndex];
  const layout = document.createElement('div');
  layout.className = 'exercise-workout';
  const artPanel = document.createElement('div');
  artPanel.className = 'exercise-workout-art';
  const illustration = document.createElement('div');
  illustration.className = 'exercise-illustration';
  if (exercise.illustrationAspectRatio) illustration.style.aspectRatio = exercise.illustrationAspectRatio;
  if (exercise.illustrationFit === 'contain') illustration.classList.add('has-contained-frames');
  illustration.innerHTML = exercise.illustration;
  if (exercise.illustrationFrames) {
    illustration.classList.add('has-frames');
    const image = illustration.querySelector('img');
    if (image) image.src = exercise.illustrationFrames[exerciseIllustrationFrameIndex];
  }
  artPanel.append(illustration);

  const details = document.createElement('div');
  details.className = 'exercise-workout-details';
  const title = document.createElement('h1');
  title.textContent = exercise.title;
  const cue = exercise.cue ? document.createElement('p') : null;
  if (cue) {
    cue.className = 'exercise-cue';
    setExerciseCue(cue, exercise.cue);
  }
  const variant = exercise.variant ? document.createElement('p') : null;
  if (variant) {
    variant.className = 'exercise-variant';
    variant.textContent = exercise.variant;
  }
  const timerWrap = document.createElement('div');
  timerWrap.className = 'exercise-timer-wrap';
  const timerRing = document.createElement('div');
  timerRing.className = 'exercise-timer-ring';
  timerRing.id = 'exercise-timer-ring';
  timerRing.style.setProperty('--timer-progress', exerciseState === 'ready' ? '0%' : '0%');
  const timerValue = document.createElement('span');
  timerValue.className = 'exercise-timer-value';
  timerValue.id = 'exercise-timer-value';
  timerValue.setAttribute('aria-live', 'off');
  timerRing.append(timerValue);
  timerWrap.append(timerRing);
  const action = document.createElement('button');
  action.type = 'button';
  action.className = 'exercise-primary';
  action.hidden = ['transition', 'transitionPaused'].includes(exerciseState);
  action.textContent = exerciseState === 'ready' ? 'Start' : exerciseState === 'paused' ? 'Wznów' : 'Pauza';
  action.addEventListener('click', handleExerciseAction);
  details.append(title);
  if (cue) details.append(cue);
  if (variant) details.append(variant);
  details.append(timerWrap, action);
  layout.append(details, artPanel);
  exerciseContent.append(layout);
  updateExerciseTimer(exerciseRemainingMs);
}
function renderMorningOverview() {
  const countdown = document.querySelector('#exercise-countdown');
  countdown.hidden = true;
  document.querySelector('#exercise-header-step').textContent = `${MORNING_EXERCISES.length} ĆWICZENIA`;
  document.querySelector('#exercise-skip').hidden = true;
  exerciseContent.replaceChildren();

  const overview = document.createElement('div');
  overview.className = 'routine-overview';
  const intro = document.createElement('div');
  intro.className = 'routine-overview-intro';
  const title = document.createElement('h1');
  title.textContent = 'Poranne rozciąganie';
  const duration = document.createElement('div');
  duration.className = 'routine-duration';
  const totalMinutes = Math.floor(MORNING_ROUTINE_SECONDS / 60);
  const remainingSeconds = MORNING_ROUTINE_SECONDS % 60;
  const formattedDuration = `${totalMinutes ? `${totalMinutes}m` : ''}${remainingSeconds ? `${remainingSeconds}s` : ''}`;
  duration.innerHTML = `<span><strong>${formattedDuration}</strong><small>Łączny czas ćwiczeń</small></span>`;
  const source = document.createElement('a');
  source.className = 'routine-source';
  source.href = MORNING_ROUTINE_VIDEO;
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  source.setAttribute('aria-label', 'Oryginalne źródło na YouTube — otwórz w nowej karcie');
  source.textContent = 'Oryginalne źródło';
  const start = document.createElement('button');
  start.type = 'button';
  start.className = 'exercise-primary routine-start';
  start.textContent = 'Start';
  start.addEventListener('click', () => {
    prepareExerciseAudio();
    exerciseView = 'workout';
    exerciseState = 'countdown';
    exerciseCountdownValue = 5;
    renderExerciseScreen();
    startExerciseCountdown();
  });
  const pauseTip = document.createElement('p');
  pauseTip.className = 'routine-pause-tip';
  pauseTip.textContent = 'Podczas odliczania do kolejnego ćwiczenia wybierz Pauza, aby spokojnie przeczytać instrukcję i obejrzeć ilustrację. Wznów odliczanie, gdy będziesz gotowa.';
  intro.append(title, duration, source, start, pauseTip);

  const first = MORNING_EXERCISES[0];
  const preview = document.createElement('section');
  preview.className = 'routine-first-exercise';
  preview.setAttribute('aria-label', 'Pierwsze ćwiczenie');
  const previewLabel = document.createElement('p');
  previewLabel.className = 'routine-first-label';
  previewLabel.textContent = 'PIERWSZE ĆWICZENIE';
  const art = document.createElement('div');
  art.className = 'routine-first-art';
  art.innerHTML = first.illustration;
  const details = document.createElement('div');
  details.className = 'routine-first-details';
  const exerciseTitle = document.createElement('h2');
  exerciseTitle.textContent = first.title;
  const cue = first.cue ? document.createElement('p') : null;
  if (cue) setExerciseCue(cue, first.cue);
  const variant = document.createElement('p');
  variant.className = 'exercise-variant';
  variant.textContent = first.variant;
  details.append(exerciseTitle);
  if (cue) details.append(cue);
  if (first.variant) details.append(variant);
  preview.append(previewLabel, details, art);
  overview.append(intro, preview);
  exerciseContent.append(overview);
}
function setExerciseCue(element, text) {
  const emphasizedText = '10 sekund';
  const emphasizedIndex = text.indexOf(emphasizedText);
  if (emphasizedIndex < 0) {
    element.textContent = text;
    return;
  }
  element.append(document.createTextNode(text.slice(0, emphasizedIndex)));
  const emphasized = document.createElement('strong');
  emphasized.textContent = emphasizedText;
  element.append(emphasized, document.createTextNode(text.slice(emphasizedIndex + emphasizedText.length)));
}
function formatTimer(milliseconds) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
  return `00:${String(seconds).padStart(2, '0')}`;
}
function updateExerciseTimer(milliseconds) {
  const value = document.querySelector('#exercise-timer-value');
  const ring = document.querySelector('#exercise-timer-ring');
  if (!value || !ring) return;
  const duration = MORNING_EXERCISES[exerciseIndex].seconds * 1000;
  const percent = Math.min(100, Math.max(0, ((duration - milliseconds) / duration) * 100));
  value.textContent = formatTimer(milliseconds);
  ring.style.setProperty('--timer-progress', `${percent}%`);
}
function handleExerciseAction() {
  if (exerciseState === 'ready') {
    prepareExerciseAudio();
    exerciseState = 'countdown';
    exerciseCountdownValue = 5;
    renderExerciseScreen();
    startExerciseCountdown();
  } else if (exerciseState === 'running') {
    exerciseRemainingMs = Math.max(0, exerciseSegmentLength - (performance.now() - exerciseSegmentStarted));
    clearExerciseTimers();
    exerciseState = 'paused';
    renderExerciseScreen();
  } else if (exerciseState === 'paused') {
    exerciseState = 'running';
    renderExerciseScreen();
    startExerciseTimer();
  }
}
function startExerciseCountdown() {
  if (exerciseCountdownId !== null) window.clearInterval(exerciseCountdownId);
  exerciseCountdownId = window.setInterval(() => {
    if (exerciseCountdownValue === 0) {
      window.clearInterval(exerciseCountdownId);
      exerciseCountdownId = null;
      exerciseState = 'running';
      renderExerciseScreen();
      startExerciseTimer();
      return;
    }
    exerciseCountdownValue--;
    document.querySelector('#countdown-number').textContent = exerciseCountdownValue;
    playCountdownCue(exerciseCountdownValue);
  }, 1000);
}
function cancelExerciseCountdown() {
  clearExerciseTimers();
  exerciseState = 'ready';
  renderExerciseScreen();
}
function handleCountdownControl() {
  if (exerciseState === 'transition') {
    if (exerciseCountdownId !== null) window.clearInterval(exerciseCountdownId);
    exerciseCountdownId = null;
    exerciseState = 'transitionPaused';
    renderExerciseScreen();
  } else if (exerciseState === 'transitionPaused') {
    exerciseState = 'transition';
    renderExerciseScreen();
    startExerciseCountdown();
  } else {
    cancelExerciseCountdown();
  }
}
function startExerciseTimer() {
  clearExerciseTimers();
  exerciseSegmentLength = exerciseRemainingMs;
  exerciseSegmentStarted = performance.now();
  startExerciseIllustrationCycle();
  exerciseTimerId = window.setInterval(() => {
    exerciseRemainingMs = Math.max(0, exerciseSegmentLength - (performance.now() - exerciseSegmentStarted));
    updateExerciseTimer(exerciseRemainingMs);
    const remainingSeconds = Math.ceil(exerciseRemainingMs / 1000);
    if ([2, 1, 0].includes(remainingSeconds) && !exerciseTimerCuedSeconds.has(remainingSeconds)) {
      exerciseTimerCuedSeconds.add(remainingSeconds);
      playCountdownCue(remainingSeconds);
    }
    if ([0, 5].includes(exerciseIndex)) {
      const durationMs = MORNING_EXERCISES[exerciseIndex].seconds * 1000;
      const elapsedMs = durationMs - exerciseRemainingMs;
      const milestoneIntervalSeconds = exerciseIndex === 0 ? 10 : 20;
      const milestoneSeconds = Math.floor(elapsedMs / (milestoneIntervalSeconds * 1000)) * milestoneIntervalSeconds;
      const finalTenStartsAt = durationMs / 1000 - 10;
      if (milestoneSeconds >= 10 && milestoneSeconds < finalTenStartsAt && !exerciseTimerCuedMilestones.has(milestoneSeconds)) {
        exerciseTimerCuedMilestones.add(milestoneSeconds);
        playCountdownCue(0);
      }
    }
    if (exerciseRemainingMs <= 0) {
      clearExerciseTimers();
      exerciseState = 'finishing';
      const action = document.querySelector('.exercise-workout-details .exercise-primary');
      if (action) action.disabled = true;
      exerciseFinishTimeoutId = window.setTimeout(() => {
        exerciseFinishTimeoutId = null;
        finishCurrentExercise();
      }, 1000);
    }
  }, 100);
}
function playCountdownCue(value) {
  if (value === 0) playExerciseCue([780], 0.36);
  else if (value === 1 || value === 2) playExerciseCue([440], 0.2, 0, 0.36);
}
function startExerciseIllustrationCycle() {
  const frames = MORNING_EXERCISES[exerciseIndex].illustrationFrames;
  if (!frames || frames.length < 2) return;
  exerciseIllustrationTimerId = window.setInterval(() => {
    exerciseIllustrationFrameIndex = (exerciseIllustrationFrameIndex + 1) % frames.length;
    const image = document.querySelector('.exercise-workout-art .exercise-illustration img');
    if (image) image.src = frames[exerciseIllustrationFrameIndex];
  }, MORNING_EXERCISES[exerciseIndex].illustrationIntervalMs || 1500);
}
function playExerciseCue(frequencies = [740], beepLength = 0.2, gap = 0.12, volume = 0.15) {
  try {
    const context = exerciseAudioContext;
    if (!context || context.state !== 'running') return;
    const firstStart = context.currentTime + 0.015;
    frequencies.forEach((frequency, index) => {
      const start = firstStart + index * (beepLength + gap);
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + beepLength);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + beepLength + 0.01);
    });
  } catch { /* Audio may be unavailable; the sequence still advances. */ }
}
function prepareExerciseAudio() {
  try {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    if (!exerciseAudioContext || exerciseAudioContext.state === 'closed') exerciseAudioContext = new AudioContextType();
    if (exerciseAudioContext.state === 'suspended') exerciseAudioContext.resume().catch(() => {});
  } catch { exerciseAudioContext = null; }
}
function finishCurrentExercise() {
  const isLastExercise = exerciseIndex + 1 >= MORNING_EXERCISES.length;
  exerciseTimerCuedSeconds = new Set();
  exerciseTimerCuedMilestones = new Set();
  if (!isLastExercise) {
    exerciseIndex++;
    exerciseIllustrationFrameIndex = 0;
    exerciseRemainingMs = MORNING_EXERCISES[exerciseIndex].seconds * 1000;
    exerciseCountdownValue = 5;
    exerciseState = 'transition';
    renderExerciseScreen();
    startExerciseCountdown();
    return;
  }
  markMorningRoutineDone();
  exerciseState = 'complete';
  renderExerciseScreen();
}
function skipCurrentExercise() {
  clearExerciseTimers();
  exerciseTimerCuedSeconds = new Set();
  exerciseTimerCuedMilestones = new Set();
  if (exerciseIndex + 1 >= MORNING_EXERCISES.length) {
    markMorningRoutineDone();
    exerciseState = 'complete';
    renderExerciseScreen();
    return;
  }
  exerciseIndex++;
  exerciseIllustrationFrameIndex = 0;
  exerciseRemainingMs = MORNING_EXERCISES[exerciseIndex].seconds * 1000;
  exerciseState = 'running';
  renderExerciseScreen();
  startExerciseTimer();
}
function markMorningRoutineDone() { onRoutineComplete(); }
let onRoutineComplete = () => {};

export function initMorningRoutine(onComplete) {
  onRoutineComplete = onComplete;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !exerciseScreen.hidden && ['countdown', 'transition', 'running'].includes(exerciseState)) {
      prepareExerciseAudio();
    }
  });
  document.querySelector('#exercise-exit').addEventListener('click', closeMorningRoutine);
  document.querySelector('#exercise-skip').addEventListener('click', skipCurrentExercise);
  document.querySelector('#countdown-cancel').addEventListener('click', handleCountdownControl);
  window.addEventListener('popstate', syncMorningRoutineRoute);
}

export function syncMorningRoutineRoute() {
  if (location.hash === MORNING_ROUTINE_HASH) openMorningRoutine({ updateUrl: false });
  else if (!exerciseScreen.hidden) leaveMorningRoutine();
}


