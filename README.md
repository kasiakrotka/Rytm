# Rytm

Prywatny, statyczny planer tygodnia jako PWA. Nie wymaga backendu ani procesu budowania. Odhaczenia są zapisywane lokalnie w przeglądarce użytkownika.

## Uruchomienie lokalne

Na Windowsie uruchom `start-local.bat` (dwuklik albo `.\start-local.bat` w PowerShellu). Skrypt otworzy `http://localhost:8000` i uruchomi serwer. Zatrzymasz go, zamykając okno konsoli albo naciskając `Ctrl+C`.

Możesz też uruchomić serwer ręcznie komendą `python -m http.server 8000`, a następnie otworzyć `http://localhost:8000`. Moduły JavaScript są ładowane przez przeglądarkę i wymagają serwera HTTP. Na `localhost` Service Worker jest wyłączony, więc lokalne zmiany widać po zwykłym odświeżeniu. W wersji HTTPS Service Worker nadal obsługuje tryb PWA.

## GitHub Pages

Wypchnij projekt na gałąź `main` repozytorium i w ustawieniach repozytorium wybierz **Settings → Pages → Build and deployment → GitHub Actions**. Workflow `.github/workflows/pages.yml` opublikuje aplikację przy każdym pushu do `main`.

## Dane

Lista zadań i konfiguracja ćwiczeń są w `app-data.js`. `app.js` składa ekran planu i kieruje kafelki do widoków zarejestrowanych w `TASK_VIEWS`. Niezależne funkcje mają własne moduły: `morning-routine.js`, `anchor.js` i `weather.js`. Nowy kafelek z własnym widokiem można dodać jako osobny moduł i zarejestrować w `TASK_VIEWS`.

Zaznaczenia pozostają w `localStorage` na urządzeniu i w przeglądarce, w której otwarto aplikację. Nie są wysyłane do GitHub Pages.
