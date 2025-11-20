const apiKey = "d1845658f92b31c64bd94f06f7188c9c";

async function searchWeather(){
    try{
        let city = document.getElementById("cityInput").value.trim();
        let weather = document.querySelector(".weather");

        weather.innerHTML = `<p>Loading...</p>`;

        let result = await fetch (`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d1845658f92b31c64bd94f06f7188c9c&units=metric`);
        let data = await result.json();

        console.log(data);

        weather.innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Description: ${data.weather[0].description}</p>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon">`
        
        }catch(error){
            console.error(error);
    }
    
}

let btn = document.querySelector(".btn");
btn.addEventListener("click",()=>{
    searchWeather();
});