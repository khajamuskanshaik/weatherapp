const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {

    const city = cityInput.value.trim();

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    document.getElementById("loading").textContent = "Loading...";

    try {

        // Step 1: Get coordinates from city name
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Get weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();

        document.getElementById("loading").textContent = "";

        displayWeather(location, weatherData);

    } catch (error) {

        document.getElementById("loading").textContent = "";

        alert(error.message);
    }
}

function displayWeather(location, weatherData) {

    const temp = weatherData.current.temperature_2m;
    const humidity = weatherData.current.relative_humidity_2m;
    const wind = weatherData.current.wind_speed_10m;

    let emoji = "🌤";

    if (temp > 35) {
        emoji = "☀";
    } else if (temp < 15) {
        emoji = "❄";
    } else {
        emoji = "🌤";
    }

    document.getElementById("city").textContent =
        `${location.name}, ${location.country}`;

    document.getElementById("temperature").textContent =
        `${emoji} ${temp}°C`;

    document.getElementById("description").textContent =
        `Weather Status: Live Data`;

    document.getElementById("humidity").textContent =
        `Humidity: ${humidity}%`;

    document.getElementById("wind").textContent =
        `Wind Speed: ${wind} km/h`;
}