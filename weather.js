const api = `https://api.openweathermap.org/data/2.5/weather?q={city name}&appid=8cb60c4e623232333733cada62b80ed8`
const inputValue = document.querySelector(".input");
const windSpeed = document.querySelector(".windspeed");
const desc = document.querySelector(".desc");
const temp = document.querySelector(".temp");


function input(e) {
    e.preventDefault()
    const word = document.querySelector('#inputValue').value
    console.log(word);

    fetch (
        `https://api.openweathermap.org/data/2.5/weather?q=${word}&appid=8cb60c4e623232333733cada62b80ed8`
    ).then((res)=>{
        return res.json()

    }).then((data) =>{
        console.log(data);

          var descp = data.weather[0].description
          var tempt = data.main.temp
          var windSpd = data.wind.speed

        //console.log(desc, temp, windSpeed);

        windSpeed.innerHTML = "WindSpeed:" + windSpd;
        desc.innerHTML = descp;
        temp.innerHTML = "Temperature:" + Math.floor((tempt - 273.15));


        
    });
  
}
inputValue.addEventListener('submit', input);
