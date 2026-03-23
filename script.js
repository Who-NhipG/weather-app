const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

const apiKey = "e62c6abcdbf34cba38b0d925b5bb0193";

searchBtn.addEventListener("click", function() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter City");
        return;
    } 

    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    

    fetch(url)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            weatherResult.innerHTML = `
                <h2>${data.name}</h2>
                <p>Temperature: ${data.main.temp}°C</p>
                <p>Weather: ${data.weather[0].description}</p>
            `;
        })
        .catch(function () {
            weatherResult.innerHTML = `<p>Unable to connect to weather service.</p>`;
        });
});