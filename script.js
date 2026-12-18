const SearchForm = document.getElementById("search-form");
const CityInput = document.getElementById("CityInput");
const ErrorMessage = document.getElementById("Error-message");


let submitCallback = async function(event) {
    event.preventDefault();

    // GET CITY FROM USER AND VALIDATE
    const city = CityInput.value.trim();

    if (city === "") {
        ErrorMessage.textContent = "Please enter a city name";
        ErrorMessage.style.color = "red";
        ErrorMessage.style.textAlign = "center";
        ErrorMessage.style.marginTop = "20px";
        return;
    }
    ErrorMessage.textContent = "";
    console.log("Ready to search for:", city);

    // NOW CALL THE GEOCODING API
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
      const response = await fetch(geoUrl);
      const data = await response.json();
      const latitude = data.results[0].latitude;
      const longitude = data.results[0].longitude;
    



    // WITH THE LATITUDES/LONGITUDES, WE CAN CALL THE WEATHER FORECAST API
    const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&temperature_unit=celsius&wind_speed_unit=kmh`;
    const response2 = await fetch(forecastUrl);
    const data2 = await response2.json();
    console.log(data2);
    // data2.current.temperature_2m
    const weather = document.getElementById("weather");
    weather.textContent = data2.current.temperature_2m;



    // 




}




SearchForm.addEventListener("submit" , submitCallback);



