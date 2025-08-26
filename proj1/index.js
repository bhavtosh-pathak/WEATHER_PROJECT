const search = document.querySelector('.search input')
const btn = document.querySelector('.search button')
async function getWeather(city) {
  try{
    const apikey="0e58e64f5e90853ca1aa8a909c55425e"
    const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="
    const a = await fetch(apiurl+city+`&appid=${apikey}`);
    
    const b = await a.json();
    console.log(b);
      if (b.cod == "404") {
      document.querySelector(".error").innerHTML = b.message;
      document.querySelector(".city").innerHTML = "";
      document.querySelector(".temp").innerHTML = "";
      document.querySelector(".humidity").innerHTML = "";
      document.querySelector(".windspeed").innerHTML = "";
      document.querySelector(".weather-icon").style.display = "none";
      return;
      
    }
    else {
      document.querySelector(".error").innerHTML = ""; 
    }
    
    
  
  document.querySelector('.city').innerHTML=b.name;
  document.querySelector('.temp').innerHTML=Math.round(b.main.temp) + "°C";
  document.querySelector('.humidity').innerHTML=b.main.humidity+"%";
  document.querySelector('.windspeed').innerHTML=b.wind.speed + " km/hr ";
  if(b.weather[0].main==="Clouds"){
    document.querySelector('.weather-icon').src="images/rain2-removebg-preview.png";

  }
  if(b.weather[0].main==="Clear"){
    document.querySelector('.weather-icon').src="images/clearweather-removebg-preview.png";

  }
  if(b.weather[0].main==="Drizzle"){
    document.querySelector('.weather-icon').src="images/drizzle-removebg-preview.png";

  }
  if(b.weather[0].main==="Mist"){
    document.querySelector('.weather-icon').src="images/mist-removebg-preview.png";

  }
  document.querySelector(".weather-icon").style.display="block"

  }

  
  catch(err){
    console.log("erorr is :", err);

}
}
btn.addEventListener('click',()=>{
  getWeather(search.value)

})
    
      
    
  









