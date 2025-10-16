const weatherform=document.querySelector(".weatherform")
const cityinput=document.querySelector(".cityInput")
const card=document.querySelector(".card")
const apikey="1495692d15e539c0a21cc1da0e56124c"


weatherform.addEventListener("submit",async event=>{
    event.preventDefault()
    const city=cityinput.value

    if(city){
        try {
            const weatherData=await getWeatherData(city)
            displayWeatherInfo(weatherData)
            
        } catch (error) {
            console.error(error)
            displayError(error)
        }

    }else{
        displayError("Please Enter a City")
    }
})

async function getWeatherData(city) {
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`
    const response =await fetch(apiurl)
    console.log(response)
    if(!response.ok){
        throw new Error("Cuold not fetch weather data")
    }
    else{
        return await response.json()
    }
}
function displayWeatherInfo(data){


    const {name: city,
        main:{temp,humidity},
        weather:[{description,id}]}=data
        card.textContent=""
        card.style.display="flex"

        const citydisplay=document.createElement("h1")
        const tempdisplay=document.createElement("p")
        const humiditydisplay=document.createElement("p")
        const skydidplay=document.createElement("p")
        const weatheremoji=document.createElement("p")
        //city name
        citydisplay.textContent=city
        card.appendChild(citydisplay)
        citydisplay.classList.add("citydisplay")
        
        //temp
        tempdisplay.textContent=`${(temp-273.15).toFixed(1)} °c`
        card.appendChild(tempdisplay)
        tempdisplay.classList.add("tempdisplay")
        

        //humidity
        humiditydisplay.textContent=`Humidity: ${humidity}%`
        card.appendChild(humiditydisplay)
        humiditydisplay.classList.add("humd")

        //sky
        skydidplay.textContent=`${description}`
        card.appendChild(skydidplay)
        skydidplay.classList.add("sky")
        

        //emoji
        weatheremoji.textContent=getWeatherEmoji(id)
        weatheremoji.classList.add("emoji")
        card.appendChild(weatheremoji)


    
}

function getWeatherEmoji(weatherId){
    switch(true){
        case(weatherId>=200 && weatherId<300):
            return"⛈️"

        case(weatherId>=300 && weatherId<400):
            return"🌦️"
        case(weatherId>=500 && weatherId<600):
            return"🌧️"
        case(weatherId>=600 && weatherId<700):
            return"❄️"
        case(weatherId>=700 && weatherId<800):
            return"💨"
        case(weatherId===800):
            return"☀️"
        case(weatherId>=800 && weatherId<810):
            return"☁️"
        default:
            return "❓"
    }

}
function displayError(message){
    const errordisplay=document.createElement("p")
    errordisplay.textContent=message
    errordisplay.classList.add("error")
    card.textContent=""
    card.style.display="flex"
    card.appendChild(errordisplay)
}