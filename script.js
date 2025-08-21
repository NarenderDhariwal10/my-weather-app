// API Options (define once)
const options = { method: 'GET', headers: { 'x-rapidapi-key': 'b3cda25051msh7447bc7434c4f2dp1bb3e8jsn0f1f0178f50a', 'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com' } };

// DOM references for cards
const cityName    = document.getElementById("cityName");
const condition   = document.getElementById("condition");
const condition2  = document.getElementById("condition2");
const feelslike_c = document.getElementById("feelslike_c");
const heatindex_c = document.getElementById("heatindex_c");
const cloud       = document.getElementById("cloud");
const humidity    = document.getElementById("humidity");
const temp_c      = document.getElementById("temp_c");
const temp_c2     = document.getElementById("temp_c2");
const wind_degree = document.getElementById("wind_degree");
const wind_dir    = document.getElementById("wind_dir");
const wind_kph    = document.getElementById("wind_kph");
const wind_kph2    = document.getElementById("wind_kph2");
const submit      = document.getElementById("submit");
const city        = document.querySelector("input");

// Function to fetch weather data
const fetchWeather = async (endpoint) => {
  const res = await fetch(endpoint, options);
  return res.json();
};

// Show weather in main cards
const getWeather = async (cityInput) => {
  try {
    cityName.innerHTML = cityInput;

    const data = await fetchWeather(
      `https://weatherapi-com.p.rapidapi.com/forecast.json?q=${cityInput}&days=3`
    );

    if (data.error) {
      condition.innerHTML = data.error.message;
      return;
    }

    condition.innerHTML   = data.current.condition.text;
    condition2.innerHTML   = data.current.condition.text;
    feelslike_c.innerHTML = data.current.feelslike_c;
    heatindex_c.innerHTML = data.current.heatindex_c;
    cloud.innerHTML       = data.current.cloud;
    humidity.innerHTML    = data.current.humidity;
    temp_c.innerHTML      = data.current.temp_c;
    temp_c2.innerHTML      = data.current.temp_c;
    wind_degree.innerHTML = data.current.wind_degree;
    wind_dir.innerHTML    = data.current.wind_dir;
    wind_kph.innerHTML    = data.current.wind_kph;
    wind_kph2.innerHTML    = data.current.wind_kph;

  } catch (err) {
    console.error("Error fetching weather:", err);
  }
};

// Fill weather data into the table
const fillTableWeather = async (city, prefix) => {
  try {
    const data = await fetchWeather(
      `https://weatherapi-com.p.rapidapi.com/current.json?q=${city}`
    );

    if (data.error) {
      document.getElementById(`${prefix}_condition`).innerText = data.error.message;
      return;
    }

    document.getElementById(`${prefix}_condition`).innerText = data.current.condition.text;
    document.getElementById(`${prefix}_feelslike`).innerText = data.current.feelslike_c + "°C";
    document.getElementById(`${prefix}_heatindex`).innerText = data.current.heatindex_c + "°C";
    document.getElementById(`${prefix}_cloud`).innerText     = data.current.cloud + "%";
    document.getElementById(`${prefix}_humidity`).innerText  = data.current.humidity + "%";
    document.getElementById(`${prefix}_temp`).innerText      = data.current.temp_c + "°C";
    document.getElementById(`${prefix}_wind_degree`).innerText = data.current.wind_degree + "°";
    document.getElementById(`${prefix}_wind_dir`).innerText  = data.current.wind_dir;
    document.getElementById(`${prefix}_wind_kph`).innerText  = data.current.wind_kph + " kph";
  } catch (err) {
    console.error("Error fetching table weather:", err);
  }
};

// Event listener for search
submit.addEventListener("click", (e) => {
  e.preventDefault();
  getWeather(city.value);
});

// Default city on load
getWeather("Delhi");

// Table cities
fillTableWeather("Boston", "boston");
fillTableWeather("Pune", "pune");
fillTableWeather("Jaipur", "jaipur");
fillTableWeather("Lucknow", "lucknow");
fillTableWeather("Gurgaon", "gurgaon");
