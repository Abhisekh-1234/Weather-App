//For all
const main_temp = document.querySelector(".main-temp");
const temp = document.querySelector(".temp");
const feel_temp = document.querySelector(".feel-temp");
const min_temp = document.querySelector(".min-temp");
const max_temp = document.querySelector(".max-temp");
const pressure = document.querySelector(".pressure");
const humidity = document.querySelector(".humididty");
const clouds_des = document.querySelector(".clouds-des");
const windSpeed = document.querySelector('.wind-speed');
const windDegree = document.querySelector('.wind-degree');
const windGust = document.querySelector('.wind-gust');
const visibility = document.querySelector('.visibility');
const clouds = document.querySelector('.clouds');
const main_humidity = document.querySelector(".main-humidity");
const btn = document.querySelector(".btn");
const inputBox = document.querySelector(".input-box");


async function checkWeather(city) {
    const api_key = "982407b94a04949a6d1aa2c44e02ba5d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;


    const weather_data = await fetch(`${url}`).then(response => response.json());
    console.log(weather_data);

    const cities = document.querySelector(".cities");
    main_temp.textContent = `${Math.round(weather_data.main.temp - 273)}°C`;
    temp.textContent = "Current-Temperature is " + `${Math.round(weather_data.main.temp - 273)}°C`;
    min_temp.textContent = "Min-Temperature is " + `${Math.round(weather_data.main.temp_min - 273)}°C`;
    max_temp.textContent = "Max-Temperature is " + `${Math.round(weather_data.main.temp_max - 273)}°C`;
    windSpeed.textContent = `Wind Speed: ${weather_data.wind.speed} m/s`;
    windDegree.textContent = `Wind Degree: ${weather_data.wind.deg}°`;
    windGust.textContent = `Wind Gust: ${weather_data.wind.gust || "N/A"} m/s`;
    visibility.textContent = `Visibility: ${weather_data.visibility} m`;
    clouds.textContent = `Clouds: ${weather_data.clouds.all}%`;
    pressure.textContent = `Pressure: ${weather_data.main.pressure} hPa`;
    main_humidity.textContent = `${weather_data.main.humidity}%`;
    clouds_des.textContent = `${weather_data.weather[0].description}`;
    cities.textContent = `Weather in ${city.charAt(0).toUpperCase() + city.slice(1)}`;


}

checkWeather("Chicago");

// checkWeather("Mumbai");
btn.addEventListener('click', ()=>{
    checkWeather(inputBox.value);
});

//weather for Dubai

const temp_j = document.querySelector(".j-temp");

const min_temp_j = document.querySelector(".j-min-temp");
const max_temp_j = document.querySelector(".j-max-temp");
const pressure_j = document.querySelector(".j-pressure");
const humidity_j = document.querySelector(".j-humididty");
const windSpeed_j = document.querySelector('.j-wind-speed');
const windDegree_j = document.querySelector('.j-wind-degree');
const windGust_j = document.querySelector('.j-wind-gust');
const visibility_j = document.querySelector('.j-visibility');
const main_humidity_j = document.querySelector(".j-main-humidity");

async function checkWeatherDubai(Dubai) {
    const api_key = "982407b94a04949a6d1aa2c44e02ba5d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${Dubai}&appid=${api_key}`;


    const weather_data = await fetch(`${url}`).then(response => response.json());
    console.log(weather_data);

    const cities = document.querySelector(".cities");
    temp_j.textContent =`${Math.round(weather_data.main.temp - 273)}°C`;
    min_temp_j.textContent =`${Math.round(weather_data.main.temp_min - 273)}°C`;
    max_temp_j.textContent =`${Math.round(weather_data.main.temp_max - 273)}°C`;
    windSpeed_j.textContent = `${weather_data.wind.speed} m/s`;
    windDegree_j.textContent = `${weather_data.wind.deg}°`;
    windGust_j.textContent = `${weather_data.wind.gust || "N/A"} m/s`;
    visibility_j.textContent = `${weather_data.visibility} m`;
    pressure_j.textContent = `${weather_data.main.pressure} hPa`;
    main_humidity_j.textContent = `${weather_data.main.humidity}%`;
}
checkWeatherDubai("Dubai");

//weather for paris
const temp_p = document.querySelector(".p-temp");
const min_temp_p = document.querySelector(".p-min-temp");
const max_temp_p = document.querySelector(".p-max-temp");
const pressure_p = document.querySelector(".p-pressure");
const humidity_p = document.querySelector(".p-humididty");
const windSpeed_p = document.querySelector('.p-wind-speed');
const windDegree_p = document.querySelector('.p-wind-degree');
const windGust_p = document.querySelector('.p-wind-gust');
const visibility_p = document.querySelector('.p-visibility');
const main_humidity_p = document.querySelector(".p-main-humidity");

async function checkWeatherParis(Paris) {
    const api_key = "982407b94a04949a6d1aa2c44e02ba5d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${Paris}&appid=${api_key}`;


    const weather_data = await fetch(`${url}`).then(response => response.json());
    console.log(weather_data);

    const cities = document.querySelector(".cities");
    temp_p.textContent =`${Math.round(weather_data.main.temp - 273)}°C`;
    min_temp_p.textContent =`${Math.round(weather_data.main.temp_min - 273)}°C`;
    max_temp_p.textContent =`${Math.round(weather_data.main.temp_max - 273)}°C`;
    windSpeed_p.textContent = `${weather_data.wind.speed} m/s`;
    windDegree_p.textContent = `${weather_data.wind.deg}°`;
    windGust_p.textContent = `${weather_data.wind.gust || "N/A"} m/s`;
    visibility_p.textContent = `${weather_data.visibility} m`;
    pressure_p.textContent = `${weather_data.main.pressure} hPa`;
    main_humidity_p.textContent = `${weather_data.main.humidity}%`;
}
checkWeatherParis("Paris");


//weather for mumbai

const temp_m = document.querySelector(".m-temp");
const min_temp_m = document.querySelector(".m-min-temp");
const max_temp_m = document.querySelector(".m-max-temp");
const pressure_m = document.querySelector(".m-pressure");
const humidity_m = document.querySelector(".m-humididty");
const windSpeed_m = document.querySelector('.m-wind-speed');
const windDegree_m = document.querySelector('.m-wind-degree');
const windGust_m = document.querySelector('.m-wind-gust');
const visibility_m = document.querySelector('.m-visibility');
const main_humidity_m = document.querySelector(".m-main-humidity");

async function checkWeatherMumbai(Mumbai) {
    const api_key = "982407b94a04949a6d1aa2c44e02ba5d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${Mumbai}&appid=${api_key}`;


    const weather_data = await fetch(`${url}`).then(response => response.json());
    console.log(weather_data);

    const cities = document.querySelector(".cities");
    temp_m.textContent =`${Math.round(weather_data.main.temp - 273)}°C`;
    min_temp_m.textContent =`${Math.round(weather_data.main.temp_min - 273)}°C`;
    max_temp_m.textContent =`${Math.round(weather_data.main.temp_max - 273)}°C`;
    windSpeed_m.textContent = `${weather_data.wind.speed} m/s`;
    windDegree_m.textContent = `${weather_data.wind.deg}°`;
    windGust_m.textContent = `${weather_data.wind.gust || "N/A"} m/s`;
    visibility_m.textContent = `${weather_data.visibility} m`;
    pressure_m.textContent = `${weather_data.main.pressure} hPa`;
    main_humidity_m.textContent = `${weather_data.main.humidity}%`;
}
checkWeatherMumbai("Mumbai");


//weather for tokyo

const temp_t = document.querySelector(".t-temp");
const min_temp_t = document.querySelector(".t-min-temp");
const max_temp_t = document.querySelector(".t-max-temp");
const pressure_t = document.querySelector(".t-pressure");
const humidity_t = document.querySelector(".t-humididty");
const windSpeed_t = document.querySelector('.t-wind-speed');
const windDegree_t = document.querySelector('.t-wind-degree');
const windGust_t = document.querySelector('.t-wind-gust');
const visibility_t = document.querySelector('.t-visibility');
const main_humidity_t = document.querySelector(".t-main-humidity");

async function checkWeatherTokyo(Tokyo) {
    const api_key = "982407b94a04949a6d1aa2c44e02ba5d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${Tokyo}&appid=${api_key}`;


    const weather_data = await fetch(`${url}`).then(response => response.json());
    console.log(weather_data);

    const cities = document.querySelector(".cities");
    temp_t.textContent =`${Math.round(weather_data.main.temp - 273)}°C`;
    min_temp_t.textContent =`${Math.round(weather_data.main.temp_min - 273)}°C`;
    max_temp_t.textContent =`${Math.round(weather_data.main.temp_max - 273)}°C`;
    windSpeed_t.textContent = `${weather_data.wind.speed} m/s`;
    windDegree_t.textContent = `${weather_data.wind.deg}°`;
    windGust_t.textContent = `${weather_data.wind.gust || "N/A"} m/s`;
    visibility_t.textContent = `${weather_data.visibility} m`;
    pressure_t.textContent = `${weather_data.main.pressure} hPa`;
    main_humidity_t.textContent = `${weather_data.main.humidity}%`;
}
checkWeatherTokyo("Tokyo");

