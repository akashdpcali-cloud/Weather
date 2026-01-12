const api="df1fe5387865125c8e42a437819bb33a";
let weatherinfo=document.querySelector(".weatherinfo");
let cityname=document.querySelector(".cityname");
let form=document.querySelector('form');

form.addEventListener('submit', (event)=>{
  event.preventDefault();
  getdata(cityname.value);
});

async function getdata(val){
  try {
    const dataArray= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${val}&appid=${api}&units=metric`);
    if(!dataArray.ok){
      throw new Error("Network error!!!");
    }
    const data= await dataArray.json();
    console.log(data);
    const iconimg=data.weather[0].icon;
    const temprature=Math.round(data.main.temp);
    const state=data.weather[0].main;
    const divArray=[
      `Feels like: ${Math.round(data.main.feels_like)}`,
      `Humidity: ${data.main.humidity}`,
      `Wind speed: ${data.wind.speed}`
    ];

    weatherinfo.innerHTML=`
       <div class="icon">
          <img src="http://openweathermap.org/img/wn/${iconimg}.png" alt="Not available">
        </div>
        <div class="temprature">${temprature}°C</div>
        <div class="state">${state}</div>
        <div class="details">
          <div>${divArray[0]}°C</div>
          <div>${divArray[1]}%</div>
          <div>${divArray[2]}m/s</div>
        </div>
    `;
    
  } catch (error) {
    weatherinfo.innerHTML=`
       <div class="icon">
          <img src="" alt="">
        </div>
        <div class="temprature"></div>
        <div class="state">Invalid city!!!</div>
        
    `;
  }
}
