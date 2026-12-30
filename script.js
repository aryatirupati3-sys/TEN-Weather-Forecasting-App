const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");

async function getWeather(city) {
    try {
        message.textContent = "Loading weather...";

        // Get city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error("Unable to search city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Try another city.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Get weather information
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`
        );

        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather data.");
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        // Weather condition
        const weatherConditions = {
            0: ["Clear Sky", "☀️"],
            1: ["Mainly Clear", "🌤️"],
            2: ["Partly Cloudy", "⛅"],
            3: ["Overcast", "☁️"],
            45: ["Foggy", "🌫️"],
            48: ["Foggy", "🌫️"],
            51: ["Light Drizzle", "🌦️"],
            53: ["Drizzle", "🌦️"],
            55: ["Heavy Drizzle", "🌧️"],
            61: ["Light Rain", "🌧️"],
            63: ["Moderate Rain", "🌧️"],
            65: ["Heavy Rain", "🌧️"],
            71: ["Light Snow", "🌨️"],
            73: ["Snow", "❄️"],
            75: ["Heavy Snow", "❄️"],
            80: ["Rain Showers", "🌦️"],
            81: ["Rain Showers", "🌧️"],
            82: ["Heavy Rain Showers", "⛈️"],
            95: ["Thunderstorm", "⛈️"],
            96: ["Thunderstorm with Hail", "⛈️"],
            99: ["Thunderstorm with Hail", "⛈️"]
        };

        const condition = weatherConditions[current.weather_code]
            || ["Unknown Condition", "🌡️"];

        // Display weather information
        document.getElementById("cityName").textContent =
            `${location.name}, ${location.country}`;

        document.getElementById("date").textContent =
            new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });

        document.getElementById("weatherIcon").textContent =
            condition[1];

        document.getElementById("temperature").textContent =
            `${Math.round(current.temperature_2m)}°C`;

        document.getElementById("description").textContent =
            condition[0];

        document.getElementById("humidity").textContent =
            `${current.relative_humidity_2m}%`;

        document.getElementById("wind").textContent =
            `${current.wind_speed_10m} km/h`;

        document.getElementById("feelsLike").textContent =
            `${Math.round(current.apparent_temperature)}°C`;

        message.textContent = "";

    } catch (error) {
        message.textContent = error.message;
    }
}

// Search button
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    getWeather(city);
});

// Search using Enter key
cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});

// Default city
getWeather("Hyderabad");
