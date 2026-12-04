const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const errorMessage = document.getElementById("errorMessage");
const weatherSection = document.getElementById("weatherSection");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const dewPoint = document.getElementById("dewPoint");
const wind = document.getElementById("wind");
const precipitation = document.getElementById("precipitation");
const cloudCover = document.getElementById("cloudCover");
const pressure = document.getElementById("pressure");
const rainProbability = document.getElementById("rainProbability");
const plantAdvice = document.getElementById("plantAdvice");
searchBtn.addEventListener("click", async function () {
    const city = cityInput.value.trim();
    try {
        const cityData = await getCityCoordinates(city);
        const weatherData = await getWeather(
            cityData.latitude,
            cityData.longitude
        );
        displayWeather(cityData.name, weatherData);
        weatherSection.classList.remove("hidden");
        // console.log(weatherData);

    } catch (error) {
        console.log(error.message);
    }
});

async function getCityCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Service indisponible (${response.status})`);
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable");
    }
    return data.results[0];
}
async function getWeather(latitude, longitude) {

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,dew_point_2m,cloud_cover,pressure_msl,wind_speed_10m,precipitation,weather_code&daily=precipitation_probability_max&forecast_days=1&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Service indisponible (${response.status})`);
    }

    const data = await response.json();

    return data;
}
function displayWeather(city, data) {

    const temp = data.current.temperature_2m;
    const windSpeed = data.current.wind_speed_10m;
    const rainChance = data.daily.precipitation_probability_max[0];
    const rain = data.current.precipitation;

    if (temp <= 2) {
        plantAdvice.textContent = "Risque de gel : protéger les plantes fragiles.";

    } else if (temp >= 35) {
        plantAdvice.textContent = "Forte chaleur : surveiller l'hydratation.";

    } else if (windSpeed >= 40) {
        plantAdvice.textContent = "Vent fort : tuteurer les jeunes plants.";

    } else if (rainChance >= 60 || rain > 0) {
        plantAdvice.textContent = "Risque de pluie : réduire l'arrosage extérieur.";

    } else {
        plantAdvice.textContent = "Conditions normales : arrosage habituel.";
    }
    cityName.textContent = city;

    temperature.textContent = `${data.current.temperature_2m} °C`;
    humidity.textContent = `${data.current.relative_humidity_2m} %`;

    dewPoint.textContent = `${data.current.dew_point_2m} °C`;

    wind.textContent = `${data.current.wind_speed_10m} km/h`;

    precipitation.textContent = `${data.current.precipitation} mm`;

    cloudCover.textContent = `${data.current.cloud_cover} %`;

    pressure.textContent = `${data.current.pressure_msl} hPa`;

    rainProbability.textContent = `${data.daily.precipitation_probability_max[0]} %`;

}