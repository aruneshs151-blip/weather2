const cityInput = document.getElementById("city-input")
const searchBtn = document.getElementById("search-btn")
const weatherDisplay = document.getElementById("weather-display")

const apiKey = "5495adab882cbf8047a6c66f4c2e5967"


async function getWeather(city){

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

showLoading()

try{

const response = await axios.get(url)

displayWeather(response.data)

}

catch(error){

showError("City not found ❌")

}

}


function displayWeather(data){

weatherDisplay.innerHTML = `

<div class="weather-card">

<h2>${data.name}</h2>

<p>🌡 Temperature: ${data.main.temp} °C</p>

<p>🌥 Weather: ${data.weather[0].description}</p>

<p>💨 Wind: ${data.wind.speed} m/s</p>

</div>

`

}


function showError(message){

weatherDisplay.innerHTML = `

<p class="error">${message}</p>

`

}


function showLoading(){

weatherDisplay.innerHTML = `

<div class="spinner"></div>

<p>Loading weather...</p>

`

}


searchBtn.addEventListener("click", () => {

const city = cityInput.value.trim()

if(city === ""){
showError("Please enter a city name")
return
}

getWeather(city)

cityInput.value=""

})


cityInput.addEventListener("keypress",(e)=>{

if(e.key === "Enter"){
searchBtn.click()
}

})