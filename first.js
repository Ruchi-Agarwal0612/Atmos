const form = document.getElementById("weatherForm");
const locationInput = document.getElementById("location");
const infoDiv = document.getElementById("weatherInfo");
const submitButton = document.getElementById("getWeather");

// Keep your existing WeatherAPI key here. For a public deployment,
// move the key to a backend so it is not exposed in browser code.
const API_KEY = "aba36a631a5c4308a93163305253005";

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const place = locationInput.value.trim();

  if (!place) {
    locationInput.focus();
    showMessage("Please enter a city or location to continue.", true);
    return;
  }

  submitButton.disabled = true;
  submitButton.innerHTML = '<span>Checking...</span><span class="spinner"></span>';
  infoDiv.classList.remove("show");
  showMessage("Getting the latest conditions for " + escapeHTML(place) + "...", false, true);

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(place)}&aqi=yes`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "We couldn't find that location. Please try another city.");
    }

    updateWeatherUI(data);
  } catch (error) {
    showMessage(error.message || "Something went wrong. Please try again.", true);
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = '<span>Get weather</span><span aria-hidden="true">↗</span>';
  }
});

function showMessage(message, isError = false, loading = false) {
  const safeMessage = escapeHTML(message);
  infoDiv.innerHTML = loading
    ? `<div class="status-message"><span class="spinner" aria-hidden="true"></span><span>${safeMessage}</span></div>`
    : `<div class="status-message ${isError ? "error-message" : ""}">${safeMessage}</div>`;
  infoDiv.classList.add("show");
}

function updateWeatherUI(data) {
  const { location, current } = data;
  const conditionIcon = current.condition.icon.startsWith("//")
    ? `https:${current.condition.icon}`
    : current.condition.icon;

  infoDiv.innerHTML = `
    <div class="weather-result">
      <h2 class="weather-location">${escapeHTML(location.name)}, ${escapeHTML(location.country)}</h2>
      <p class="weather-time">Local time · ${escapeHTML(location.localtime)}</p>
      <img class="weather-icon" src="${escapeHTML(conditionIcon)}" alt="${escapeHTML(current.condition.text)}" />
      <p class="weather-condition">${escapeHTML(current.condition.text)}</p>
      <p class="weather-temperature">${current.temp_c}°<span>C</span></p>
      <div class="weather-metrics">
        <div class="metric"><span>FEELS LIKE</span><strong>${current.feelslike_c}°C</strong></div>
        <div class="metric"><span>HUMIDITY</span><strong>${current.humidity}%</strong></div>
        <div class="metric"><span>WIND</span><strong>${current.wind_kph} km/h</strong></div>
      </div>
    </div>
  `;
  infoDiv.classList.add("show");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}
