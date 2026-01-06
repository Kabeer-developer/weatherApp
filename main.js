const cityInput = document.getElementById("input");
const getWeather = document.getElementById("Btn");
const card = document.querySelector(".card");
const apiKey = "73abf56b9f6c3ca9a148ea3677032fbf";

getWeather.addEventListener("click",async ()=> {
    const city = cityInput.value;

    if(city) {
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);

        }
        catch(error) {
            displayError(error.message);
        }
    } else {
        displayError("Please enter a city name");
    }
})

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl);
    console.log(response);

    if(!response.ok) {
        throw new Error("Could not fetch weather data");
    }
    return await response.json();
    
}


function displayWeatherInfo(data) {
    const {name: city, main: {temp,humidity}, weather:[{description,id}] } = data;
    console.log(city, temp, humidity, description, id);
    console.log(data);

    card.textContent = "";
    card.style.display = "block";

    const cityElem = document.createElement("h1");
    cityElem.textContent = city;
    card.appendChild(cityElem);

    const tempElem = document.createElement("p");
    tempElem.textContent = `Temperature: ${temp}°C`;
    card.appendChild(tempElem);

    const humidityElem = document.createElement("p");
    humidityElem.textContent = `Humidity: ${humidity}%`;
    card.appendChild(humidityElem);

    const descriptionElem = document.createElement("p");
    descriptionElem.textContent = `Description: ${description}`;
    card.appendChild(descriptionElem);

    const iconElem = document.createElement("p");
    iconElem.textContent = getWeatherIcon(id);
    card.appendChild(iconElem);
}

function getWeatherIcon(weatherId) {
    switch(true) {
        case weatherId >= 200 && weatherId < 300:
            return "⛈️"; 
        case weatherId >= 300 && weatherId < 400:
            return "🌧️"; 
        case weatherId >= 500 && weatherId < 600:
            return "🌧️"; 
        case weatherId >= 600 && weatherId < 700:
            return "❄️"; 
        case weatherId >= 700 && weatherId < 800:
            return "🌫️"; 
        case weatherId === 800:
            return "☀️"; 
        case weatherId > 800 && weatherId < 804:
            return "⛅";
        default:
            return "❓";
    }
}

function displayError(message) {
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("error");
    
    card.textContent = "";
    card.style.display = "block";
    card.appendChild(errorDisplay);
}

