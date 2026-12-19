async function loadWeather() {
  const temperature = document.querySelector('#weather-temperature');
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=51.1079&longitude=17.0385&current=temperature_2m&temperature_unit=celsius&timezone=Europe%2FWarsaw';
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Weather request failed');
    const data = await response.json();
    const value = data.current?.temperature_2m;
    if (!Number.isFinite(value)) throw new Error('Temperature unavailable');
    temperature.textContent = `${Math.round(value)}°C`;
    temperature.title = 'Aktualna temperatura modelowa';
  } catch {
    temperature.textContent = '—°C';
    temperature.title = 'Temperatura chwilowo niedostępna';
  }
}


export { loadWeather };

