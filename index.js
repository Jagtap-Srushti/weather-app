import { API_KEY } from "./config.js";

const weatherForm = document.querySelector(".weatherForm");
    const cityInput = document.querySelector(".cityInput");
    const card = document.querySelector(".card");
    const apiKey = API_KEY;

    weatherForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const city = cityInput.value.trim();
      if (!city) {
        displayError("Please enter a city");
        return;
      }
      try {
        const data = await getWeatherData(city);
        displayWeatherInfo(data);
      } catch {
        displayError("City not found");
      }
    });

    async function getWeatherData(city) {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const res = await fetch(url);
      if (!res.ok) throw new Error();
      return await res.json();
    }

    function displayWeatherInfo(data) {
      const {
        name,
        main: { temp, humidity },
        weather: [{ description, id }],
      } = data;

      card.innerHTML = "";
      card.style.display = "flex";

      const cityDisplay = document.createElement("h1");
      const tempDisplay = document.createElement("p");
      const humidityDisplay = document.createElement("p");
      const descDisplay = document.createElement("p");
      const weatherEmoji = document.createElement("p");

      cityDisplay.textContent = name;
      tempDisplay.textContent = `${temp.toFixed(1)}°C`;
      humidityDisplay.textContent = `Humidity: ${humidity}%`;
      descDisplay.textContent = description;
      weatherEmoji.textContent = getWeatherEmoji(id);

      cityDisplay.classList.add("cityDisplay");
      tempDisplay.classList.add("tempDisplay");
      humidityDisplay.classList.add("humidityDisplay");
      descDisplay.classList.add("descDisplay");
      weatherEmoji.classList.add("weatherEmoji");

      card.append(
        cityDisplay,
        tempDisplay,
        humidityDisplay,
        descDisplay,
        weatherEmoji
      );
    }

    function getWeatherEmoji(id) {
      switch (true) {
        case id >= 200 && id < 300:
          return "⛈️";
        case id >= 300 && id < 400:
          return "🌦️";
        case id >= 500 && id < 600:
          return "🌧️";
        case id >= 600 && id < 700:
          return "❄️";
        case id === 800:
          return "☀️";
        case id >= 801 && id < 900:
          return "☁️";
        default:
          return "❓";
      }
    }

    function displayError(msg) {
      card.innerHTML = "";
      card.style.display = "flex";
      const error = document.createElement("p");
      error.textContent = msg;
      error.classList.add("errorDisplay");
      card.appendChild(error);
    }