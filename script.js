const weatherData = {
    pune: { temp: "28°C", humidity: "60%", condition: "Sunny" },
    mumbai: { temp: "30°C", humidity: "70%", condition: "Cloudy" },
    delhi: { temp: "25°C", humidity: "55%", condition: "Clear" },
    bangalore: { temp: "22°C", humidity: "65%", condition: "Rainy" }
};

function getWeather() {
    const cityInput = document.getElementById("cityInput").value.toLowerCase();

    if (weatherData[cityInput]) {
        document.getElementById("city").innerText =
            cityInput.toUpperCase();

        document.getElementById("temp").innerText =
            "Temperature: " + weatherData[cityInput].temp;

        document.getElementById("humidity").innerText =
            "Humidity: " + weatherData[cityInput].humidity;

        document.getElementById("condition").innerText =
            "Condition: " + weatherData[cityInput].condition;
    } else {
        alert("City data not available!");
    }
}
