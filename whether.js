const cityinput = document.getElementById("cityinput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");


// Search button
searchBtn.addEventListener("click", getWeather);


// Get weather function
async function getWeather() {

    const city = cityinput.value.trim();

    // Check empty input
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    try {

        // =========================
        // 1. Get location
        // =========================

        const localResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        const localData = await localResponse.json();

        // Check city
        if (!localData.results || localData.results.length === 0) {
            alert("City not found");
            return;
        }

        // Get first location
        const location = localData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;


        // =========================
        // 2. Get weather
        // =========================

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
        );

        const weatherData = await weatherResponse.json();

        const currentWeather = weatherData.current;


        // =========================
        // 3. Display weather
        // =========================

        cityName.innerText = location.name;

        temperature.innerText =
            `${currentWeather.temperature_2m} °C`;

        humidity.innerText =
            `${currentWeather.relative_humidity_2m}%`;

        wind.innerText =
            `${currentWeather.wind_speed_10m} km/h`;


        // =========================
        // 4. Weather description
        // =========================

        const weatherDescription =
            getWeatherDescription(currentWeather.weather_code);

        condition.innerText = weatherDescription;


        // =========================
        // 5. Weather icon
        // =========================

        weatherIcon.innerText =
            getWeatherIcon(currentWeather.weather_code);

    }

    catch (error) {

        console.error(error);

        alert("Unable to get weather details!");

    }
}



// =================================
// Weather Description
// =================================

function getWeatherDescription(code) {

    if (code === 0) {

        return "Clear Sky";

    } else if (code === 1 || code === 2) {

        return "Partly Cloudy";

    } else if (code === 3) {

        return "Overcast";

    } else if (code === 45 || code === 48) {

        return "Foggy";

    } else if (code >= 51 && code <= 57) {

        return "Drizzle";

    } else if (code >= 61 && code <= 67) {

        return "Rainy";

    } else if (code >= 71 && code <= 77) {

        return "Snowy";

    } else if (code >= 80 && code <= 82) {

        return "Rain Showers";

    } else if (code >= 85 && code <= 86) {

        return "Snow Showers";

    } else if (code >= 95 && code <= 99) {

        return "Thunderstorm";

    } else {

        return "Unknown";

    }
}



// =================================
// Weather Icon
// =================================

function getWeatherIcon(code) {

    if (code === 0) {

        return "☀️";

    } else if (code === 1 || code === 2) {

        return "🌤️";

    } else if (code === 3) {

        return "☁️";

    } else if (code === 45 || code === 48) {

        return "🌫️";

    } else if (code >= 51 && code <= 57) {

        return "🌦️";

    } else if (code >= 61 && code <= 67) {

        return "🌧️";

    } else if (code >= 71 && code <= 77) {

        return "❄️";

    } else if (code >= 80 && code <= 82) {

        return "🌧️";

    } else if (code >= 85 && code <= 86) {

        return "🌨️";

    } else if (code >= 95 && code <= 99) {

        return "⛈️";

    } else {

        return "❓";

    }
}