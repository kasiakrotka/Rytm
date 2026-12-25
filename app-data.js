export const WEEKDAYS = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
export const TASK_CATEGORIES = [
  { title: 'Zdrowie', tasks: ['Poranne rozciąganie', 'Rozciąganie w trakcie pracy', 'Rozciąganie po pracy'] },
  { title: 'Dom', tasks: ['Porządki', 'Podlewanie roślin'] },
  { title: 'Zwierzaki', tasks: ['Odkłaczanie', 'Pazurki'] },
  { title: 'Dla siebie', tasks: ['Chwila dla siebie', 'Czas na hobby', 'Czas dla siebie', 'Chwila na hobby', 'Wieczorne wyciszenie', 'Spokojny początek dnia', 'Przygotuj się na tydzień'] },
];
export const TASKS_BY_DAY = [
  ['Poranne rozciąganie', 'Rozciąganie w trakcie pracy', 'Rozciąganie po pracy', 'Chwila dla siebie', 'Porządki', 'Wieczorne wyciszenie', 'Odkłaczanie', 'Pazurki'],
  ['Poranne rozciąganie', 'Rozciąganie w trakcie pracy', 'Rozciąganie po pracy', 'Chwila dla siebie', 'Porządki', 'Wieczorne wyciszenie', 'Odkłaczanie', 'Pazurki'],
  ['Poranne rozciąganie', 'Rozciąganie w trakcie pracy', 'Podlewanie roślin', 'Porządki', 'Czas na hobby', 'Wieczorne wyciszenie', 'Odkłaczanie', 'Pazurki'],
  ['Poranne rozciąganie', 'Rozciąganie w trakcie pracy', 'Rozciąganie po pracy', 'Chwila dla siebie', 'Porządki', 'Wieczorne wyciszenie', 'Odkłaczanie', 'Pazurki'],
  ['Poranne rozciąganie', 'Rozciąganie w trakcie pracy', 'Rozciąganie po pracy', 'Chwila dla siebie', 'Porządki', 'Wieczorne wyciszenie', 'Odkłaczanie', 'Pazurki'],
  ['Poranne rozciąganie', 'Czas dla siebie', 'Porządki', 'Podlewanie roślin', 'Chwila na hobby', 'Wieczorne wyciszenie', 'Odkłaczanie', 'Pazurki'],
  ['Spokojny początek dnia', 'Przygotuj się na tydzień', 'Poranne rozciąganie', 'Chwila dla siebie', 'Porządki', 'Wieczorne wyciszenie', 'Odkłaczanie', 'Pazurki'],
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
    title: 'Rotacja odcinka piersiowego w lewo',
    seconds: 30,
    illustration: '<img src="./illustrations/moring-stretching/03-skret-siedzacy-lewo.png" alt="Rotacja odcinka piersiowego w lewo">',
  },
  {
    title: 'Rotacja odcinka piersiowego w prawo',
    seconds: 30,
    illustration: '<img src="./illustrations/moring-stretching/04-skret-siedzacy-prawo.png" alt="Rotacja odcinka piersiowego w prawo">',
  },
  {
    title: 'Rozciąganie górnej części mięśnia czworobocznego - lewa strona',
    seconds: 30,
    illustration: '<div class="exercise-illustration-pair"><img src="./illustrations/moring-stretching/05-rozciaganie-szyi-w-bok.png" alt="Rozciąganie szyi w bok"><img src="./illustrations/moring-stretching/06-rozciaganie-szyi-w-przod.png" alt="Rozciąganie szyi w przód"></div>',
  },
  {
    title: 'Rozciąganie górnej części mięśnia czworobocznego - prawa strona',
    seconds: 30,
    illustration: '<div class="exercise-illustration-pair is-right"><img src="./illustrations/moring-stretching/05-rozciaganie-szyi-w-bok.png" alt="Rozciąganie szyi w bok po prawej stronie"><img src="./illustrations/moring-stretching/06-rozciaganie-szyi-w-przod.png" alt="Rozciąganie szyi w przód po prawej stronie"></div>',
  },
  {
    title: 'Koci grzbiet – krowi grzbiet',
    cue: 'Ustaw się na czworakach, z dłońmi pod barkami i kolanami pod biodrami. Zacznij od kociego grzbietu przez 20 sekund, potem przez kolejne 20 sekund wykonuj ruch krowy, łagodnie opuszczając brzuch i unosząc klatkę piersiową. Zmieniaj ruch przy każdym długim sygnale i powtarzaj naprzemiennie do końca 2 minut.',
    seconds: 120,
    illustration: '<img src="./illustrations/moring-stretching/07-koci-grzbiet.png" alt="Pozycja kociego grzbietu">',
    illustrationFrames: ['./illustrations/moring-stretching/07-koci-grzbiet.png', './illustrations/moring-stretching/08-krowa.png'],
    illustrationIntervalMs: 2000,
    illustrationAspectRatio: '1752 / 897',
  },
  {
    title: 'Rozciąganie mięśni zginaczy prawego stawu biodrowego',
    seconds: 30,
    illustration: '<img src="./illustrations/moring-stretching/09-wykrok-z-kolanem.png" alt="Rozciąganie mięśni zginaczy prawego stawu biodrowego">',
  },
  {
    title: 'Rozciąganie lewego mięśnia dwugłowego uda',
    seconds: 30,
    illustration: '<img src="./illustrations/moring-stretching/10-wykrok-ze-skłonem.png" alt="Rozciąganie lewego mięśnia dwugłowego uda">',
  },
  {
    title: 'Rozciąganie wewnętrznej strony lewego uda',
    seconds: 30,
    illustration: '<img src="./illustrations/moring-stretching/11-boczny-wykrok.png" alt="Rozciąganie wewnętrznej strony lewego uda">',
  },
  {
    title: 'Rozciąganie wewnętrznej strony prawego uda',
    seconds: 30,
    illustration: '<img class="flip-horizontal" src="./illustrations/moring-stretching/11-boczny-wykrok.png" alt="Rozciąganie wewnętrznej strony prawego uda">',
  },
  {
    title: 'Rozciąganie mięśni zginaczy lewego stawu biodrowego',
    seconds: 30,
    illustration: '<img class="flip-horizontal" src="./illustrations/moring-stretching/09-wykrok-z-kolanem.png" alt="Rozciąganie mięśni zginaczy lewego stawu biodrowego">',
  },
  {
    title: 'Rozciąganie prawego mięśnia dwugłowego uda',
    seconds: 30,
    illustration: '<img class="flip-horizontal" src="./illustrations/moring-stretching/10-wykrok-ze-skłonem.png" alt="Rozciąganie prawego mięśnia dwugłowego uda">',
  },
  {
    title: 'Otwieranie klatki piersiowej',
    seconds: 30,
    illustration: '<img src="./illustrations/moring-stretching/12-otwarcie-klatki piersiowej.png" alt="Otwieranie klatki piersiowej">',
  },
  {
    title: 'Rozciąganie z uniesieniem ramion nad głowę i ugięciem łokci do „W”',
    seconds: 60,
    illustration: '<img src="./illustrations/moring-stretching/13-rozciaganie-calego-ciala.png" alt="Rozciąganie całego ciała z ramionami nad głową">',
    illustrationFrames: ['./illustrations/moring-stretching/13-rozciaganie-calego-ciala.png', './illustrations/moring-stretching/14-otwarcie-ramion.png'],
    illustrationIntervalMs: 2000,
    illustrationAspectRatio: '1 / 1',
    illustrationFit: 'contain',
  },
];
export const MORNING_ROUTINE_VIDEO = 'https://www.youtube.com/watch?v=t2jel6q1GRk&list=PLkm27RCphCInm-fwHvqsXY4cntm7LFzX9&index=65';
export const MORNING_ROUTINE_SECONDS = MORNING_EXERCISES.reduce((total, exercise) => total + exercise.seconds, 0);
export const MORNING_ROUTINE_HASH = '#poranne-rozciaganie';


