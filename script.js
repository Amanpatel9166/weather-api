document.addEventListener('DOMContentLoaded', () => {

    const container = document.querySelector('.container');
    const searchButton = document.querySelector('.search-box button');
    const searchInput = document.querySelector('.search-box input');
    const weatherbox = document.querySelector('.weather-box');
    const weatherdetails = document.querySelector('.weather-details');
    const loadIndicator = document.querySelector('.load');
    const weatherimage = document.querySelector('.weather-box img');

    function showError404() {
        alert("City not found. Please enter a valid city name.");
    }

    // 🌈 Background changer function
    function setBackground(weather) {
        const body = document.body;

        if (weather.includes("clear")) {
            body.style.background = "linear-gradient(135deg, #f9d423, #ff4e50)";
        } else if (weather.includes("cloud")) {
            body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
        } else if (weather.includes("rain") || weather.includes("drizzle") || weather.includes("thunderstorm")) {
            body.style.background = "linear-gradient(135deg, #667db6, #0082c8)";
        } else if (weather.includes("snow")) {
            body.style.background = "linear-gradient(135deg, #83a4d4, #b6fbff)";
        } else if (weather.includes("mist") || weather.includes("haze") || weather.includes("fog") || weather.includes("smoke")) {
            body.style.background = "linear-gradient(135deg, #606c88, #3f4c6b)";
        } else {
            body.style.background = "linear-gradient(135deg, #74ebd5, #ACB6E5)";
        }
    }

    searchButton.addEventListener('click', () => {

        const APIKey = 'b086225fa13d747119484bd09f2f6283'; // <-- apna API key
        const city = searchInput.value.trim();

        if (city === '') return;

        weatherimage.src = '';
        weatherbox.style.display = 'none';
        weatherdetails.style.display = 'none';
        loadIndicator.style.display = 'block';

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}&units=metric`)
            .then(response => response.json())
            .then(data => handleweatherData(data))
            .catch(error => {
                console.error('Error fetching Weather Data:', error);
                showError404();
            })
            .finally(() => loadIndicator.style.display = 'none'); // Hide loader
    });

    function handleweatherData(data) {
        if (data.cod === '404') {
            console.log('not found');
            showError404();
            return;
        }
        updateWeatherUI(data);
    }

    function updateWeatherUI(data) {

        const temperature = document.querySelector('.weather-box .temperature');
        const description = document.querySelector('.weather-box .description');
        const humidity = document.querySelector('.weather-details .humidity span');
        const wind = document.querySelector('.weather-details .wind span');

        // ✅ Weather condition ko lowercase me le rahe hain
        const weatherMain = data.weather[0].main.toLowerCase();

        // 🌤️ Icon selection
        switch (weatherMain) {
            case 'clear':
                weatherimage.src = 'images/clear.png';
                break;
            case 'rain':
            case 'drizzle':
            case 'thunderstorm':
                weatherimage.src = 'images/heavy-rain.png';
                break;
            case 'smoke':
            case 'haze':
            case 'mist':
            case 'fog':
                weatherimage.src = 'images/mist (1).png';
                break;
            case 'snow':
                weatherimage.src = 'images/snow (1).png';
                break;
            case 'clouds':
                weatherimage.src = 'images/cloud.png';
                break;
            default:
                weatherimage.src = 'images/clear.png';
        }

        // 🌈 Background update
        setBackground(weatherMain);

        // Weather details update
        temperature.innerHTML = `${parseInt(data.main.temp)}<span>°C</span>`;
        description.innerHTML = `${data.weather[0].description}`;
        humidity.innerHTML = `${data.main.humidity}%`;
        
        wind.innerHTML = `${parseInt(data.wind.speed)}km/h`;

        weatherbox.style.display = 'block';
        weatherdetails.style.display = 'flex';
        weatherbox.classList.add("fadeIn");
        weatherdetails.classList.add("fadeIn");
        container.style.height = '620px';
    }
});
// 🌍 Current Location Weather
function getCurrentLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                const APIKey = 'b086225fa13d747119484bd09f2f6283'; // apna key

                fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${APIKey}&units=metric`)
                    .then(response => response.json())
                    .then(data => handleweatherData(data))
                    .catch(error => {
                        console.error("Error fetching current location weather:", error);
                        alert("⚠️ Current location weather not available.");
                    });
            },
            (error) => {
                alert("⚠️ Location access denied. Please enable GPS.");
            }
        );
    } else {
        alert("⚠️ Geolocation is not supported by this browser.");
    }
}
getCurrentLocationWeather();