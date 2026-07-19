const CONDITIONS = [
  { name: 'Ensolarado', icon: '☀️', bg: 'linear-gradient(135deg, #f39c12, #f1c40f)' },
  { name: 'Parcialmente nublado', icon: '⛅', bg: 'linear-gradient(135deg, #2980b9, #6dd5fa)' },
  { name: 'Nublado', icon: '☁️', bg: 'linear-gradient(135deg, #757f9a, #d7dde8)' },
  { name: 'Chuvoso', icon: '🌧️', bg: 'linear-gradient(135deg, #373b44, #4286f4)' },
  { name: 'Tempestade', icon: '⛈️', bg: 'linear-gradient(135deg, #232526, #414345)' },
];
const DAYS = ['Amanhã', 'Depois', 'Em 3 dias'];

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const cityNameEl = document.getElementById('city-name');
const weatherIconEl = document.getElementById('weather-icon');
const temperatureEl = document.getElementById('temperature');
const conditionEl = document.getElementById('condition');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const forecastEl = document.getElementById('forecast');
const card = document.getElementById('card');

function randomCondition() {
  return CONDITIONS[Math.floor(Math.random() * CONDITIONS.length)];
}

function generateWeather(city) {
  const condition = randomCondition();
  const temperature = Math.floor(Math.random() * 20) + 15;
  const humidity = Math.floor(Math.random() * 50) + 30;
  const wind = Math.floor(Math.random() * 30) + 5;

  cityNameEl.textContent = city;
  weatherIconEl.textContent = condition.icon;
  temperatureEl.textContent = `${temperature}°C`;
  conditionEl.textContent = condition.name;
  humidityEl.textContent = humidity;
  windEl.textContent = wind;
  document.body.style.background = condition.bg;

  forecastEl.innerHTML = DAYS.map(day => {
    const c = randomCondition();
    const t = Math.floor(Math.random() * 20) + 15;
    return `
      <div class="forecast-day">
        <div>${day}</div>
        <div class="icon-small">${c.icon}</div>
        <div>${t}°C</div>
      </div>`;
  }).join('');
}

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) generateWeather(city);
});

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') searchBtn.click();
});

generateWeather(cityInput.value);
