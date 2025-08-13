const apiname = "https://api.openweathermap.org/data/2.5/weather?q=";
const apikey = "a1a2f9b9a74dbc7f2ff0517351b2a1ed";

document.addEventListener("DOMContentLoaded", () => {
  const searchbtn = document.getElementById("searchbtn");

  searchbtn.addEventListener("click", () => {
    const searchbox = document.getElementById("searchbox").value;
    checkweather(searchbox);
  });
});

async function checkweather(city) {
  const Response = await fetch(apiname + `${city}` + `&appid=${apikey}`);
  var data = await Response.json();
  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp .temperature").innerHTML = data.main.temp + "%";
  document.querySelector(".last .humidity .humi ").innerHTML =
    data.main.humidity;
  document.querySelector(".last .wind .wind").innerHTML = data.wind.speed;
  document.querySelector(".mid .weeathers .weeather").innerHTML =
    data.weather[0].main;
  document.querySelector(".mid .pressures .pressure").innerHTML =
    data.main.pressure;
  console.log(data);

  var weather = data.weather[0].main;
  const weathercondition = document.getElementById("image");

  if (weather === "Clouds") {
    weathercondition.src = "clouds_17102874.gif";
  } else if (weather === "Rain") {
    weathercondition.src = " rain_17102963.gif";
  } else if (weather === "Winter") {
    weathercondition.src = "rain_17102963.gif";
  } else if (weather === "Thuderstorm") {
    weathercondition.src = "storm_17102956.gif";
  } else if (weather === "Snow") {
    weathercondition.src = "snow_17103085.gif";
  } else if (weather === "Smoke") {
    weathercondition.src = "wind_17484928.gif";
  } else if (weather === "Drizzle") {
    weathercondition.src = "weather_14822191.gif";
  } else if (weather === "Dust") {
    weathercondition.src = "wind_17484928.gif";
  }
}
