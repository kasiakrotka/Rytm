export const WEEKDAYS = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
export const TASKS_BY_DAY = [
  ['Poranne rozciąganie', 'Ćwiczenia w środku dnia', 'Ćwiczenia po pracy', 'Chwila dla siebie', 'Małe porządki', 'Wieczorne wyciszenie'],
  ['Poranne rozciąganie', 'Ćwiczenia w środku dnia', 'Ćwiczenia po pracy', 'Chwila dla siebie', 'Małe porządki', 'Wieczorne wyciszenie'],
  ['Poranne rozciąganie', 'Ćwiczenia w środku dnia', 'Podlej roślinki', 'Małe porządki', 'Czas na hobby', 'Wieczorne wyciszenie'],
  ['Poranne rozciąganie', 'Ćwiczenia w środku dnia', 'Ćwiczenia po pracy', 'Chwila dla siebie', 'Małe porządki', 'Wieczorne wyciszenie'],
  ['Poranne rozciąganie', 'Ćwiczenia w środku dnia', 'Ćwiczenia po pracy', 'Chwila dla siebie', 'Małe porządki', 'Wieczorne wyciszenie'],
  ['Poranne rozciąganie', 'Czas dla siebie', 'Małe porządki', 'Zadbaj o roślinki', 'Chwila na hobby', 'Wieczorne wyciszenie'],
  ['Spokojny początek dnia', 'Przygotuj się na tydzień', 'Poranne rozciąganie', 'Chwila dla siebie', 'Małe porządki', 'Wieczorne wyciszenie'],
];
export const MORNING_EXERCISES = [
  {
    title: 'Rozciąganie rotacyjne odcinka lędźwiowego',
    cue: 'Połóż się na plecach ze zgiętymi kolanami i stopami na podłodze. Powoli opuść złączone kolana na jedną stronę (nie odrywając barków od maty), przytrzymaj 10 sekund, wróć do środka i powtórz na drugą stronę.',
    variant: 'Mocniejszy wariant: pozostaw jedną nogę wyprostowaną na podłodze. Zgięte kolano poprowadź przeciwną ręką na bok.',
    seconds: 60,
    illustration: '<img src="./illustrations/moring-stretching/0-skret-na-lezaco-ramiona-wzdluz.png" alt="Kobieta leżąca na plecach ze zgiętymi kolanami i ramionami wzdłuż ciała">',
    illustrationFrames: ['./illustrations/moring-stretching/0-skret-na-lezaco-ramiona-wzdluz.png', './illustrations/moring-stretching/01-skret-na-lezaco-ramiona-wzdluz.png', './illustrations/moring-stretching/0-skret-na-lezaco-ramiona-wzdluz.png', './illustrations/moring-stretching/02-skret-na-lezaco-pozycja-ze-zdjecia-flat.png'],
  },
  {
    title: 'Delikatny skłon w bok',
    cue: 'Unieś jedną rękę i spokojnie przechyl się w drugą stronę. Bez pośpiechu.',
    seconds: 20,
    illustration: '<svg viewBox="0 0 320 280" role="img" aria-label="Ilustracja delikatnego skłonu w bok"><circle cx="160" cy="140" r="116" fill="#e8f7ff"/><circle cx="174" cy="68" r="24" fill="#efbd96"/><path d="M157 63q17-27 36-2" fill="none" stroke="#56423c" stroke-width="10" stroke-linecap="round"/><path d="M161 99q-5 42-23 84" fill="none" stroke="#58a700" stroke-width="23" stroke-linecap="round"/><path d="m151 112-37-22-11-46m41 50 43-34 18-40" fill="none" stroke="#58a700" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="m139 183-15 61m15-61 25 61" fill="none" stroke="#4f7690" stroke-width="18" stroke-linecap="round"/><path d="M120 247h-20m43 0h20" fill="none" stroke="#e98a72" stroke-width="11" stroke-linecap="round"/><path d="M78 127c7-13 18-20 31-23m123 31c-5 12-14 20-26 24" fill="none" stroke="#f0c45e" stroke-width="6" stroke-linecap="round"/></svg>',
  },
  {
    title: 'Rozluźnij ramiona',
    cue: 'Unieś barki w stronę uszu, a potem powoli je opuść. Oddychaj swobodnie.',
    seconds: 25,
    illustration: '<svg viewBox="0 0 320 280" role="img" aria-label="Ilustracja rozluźniania ramion"><circle cx="160" cy="140" r="116" fill="#fff4df"/><circle cx="160" cy="67" r="24" fill="#efbd96"/><path d="M143 62q17-27 36-2" fill="none" stroke="#56423c" stroke-width="10" stroke-linecap="round"/><path d="M160 98v91" fill="none" stroke="#58a700" stroke-width="23" stroke-linecap="round"/><path d="m149 111-33 10-13 36m68-46 33 10 13 36" fill="none" stroke="#58a700" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="m155 190-24 55m34-55 25 55" fill="none" stroke="#4f7690" stroke-width="18" stroke-linecap="round"/><path d="M124 247h-20m94 0h19" fill="none" stroke="#e98a72" stroke-width="11" stroke-linecap="round"/><path d="M86 89c10-8 22-11 34-8m80 0c13-2 24 1 34 9" fill="none" stroke="#f0c45e" stroke-width="6" stroke-linecap="round"/></svg>',
  },
];
export const MORNING_ROUTINE_VIDEO = 'https://www.youtube.com/watch?v=t2jel6q1GRk&list=PLkm27RCphCInm-fwHvqsXY4cntm7LFzX9&index=65';
export const MORNING_ROUTINE_SECONDS = MORNING_EXERCISES.reduce((total, exercise) => total + exercise.seconds, 0);
export const MORNING_ROUTINE_HASH = '#poranne-rozciaganie';


