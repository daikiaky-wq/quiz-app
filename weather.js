const API_URL = 'https://api.openweathermap.org/data/2.5/weather?q=Tokyo&units=metric&lang=ja';

const loadingState = document.getElementById('loading-state');
const errorState = document.getElementById('error-state');
const weatherContent = document.getElementById('weather-content');
const errorMessage = document.getElementById('error-message');

function showState(state) {
  loadingState.classList.add('hidden');
  errorState.classList.add('hidden');
  weatherContent.classList.add('hidden');
  state.classList.remove('hidden');
}

function showError(message) {
  errorMessage.textContent = message;
  showState(errorState);
}

function formatDate() {
  return new Date().toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });
}

function displayWeather(data) {
  document.getElementById('city-name').textContent = '東京';
  document.getElementById('date-text').textContent = formatDate();

  const iconCode = data.weather[0].icon;
  document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  document.getElementById('weather-icon').alt = data.weather[0].description;

  document.getElementById('temp').textContent = Math.round(data.main.temp);
  document.getElementById('weather-desc').textContent = data.weather[0].description;
  document.getElementById('feels-like').textContent = `${Math.round(data.main.feels_like)}°C`;
  document.getElementById('humidity').textContent = `${data.main.humidity}%`;
  document.getElementById('wind-speed').textContent = `${data.wind.speed} m/s`;
  document.getElementById('temp-range').textContent =
    `${Math.round(data.main.temp_max)}° / ${Math.round(data.main.temp_min)}°C`;

  showState(weatherContent);
}

async function fetchWeather() {
  if (typeof CONFIG === 'undefined' || !CONFIG.apiKey || CONFIG.apiKey === 'YOUR_API_KEY_HERE') {
    showError('config.js にOpenWeatherMap APIキーを設定してください。');
    return;
  }

  showState(loadingState);

  try {
    const response = await fetch(`${API_URL}&appid=${CONFIG.apiKey}`);

    if (response.status === 401) {
      showError('APIキーが無効です。config.js のキーを確認してください。');
      return;
    }
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError('天気データの取得に失敗しました。ネットワーク接続を確認してください。');
    console.error(error);
  }
}

document.getElementById('reload-btn').addEventListener('click', fetchWeather);

fetchWeather();
