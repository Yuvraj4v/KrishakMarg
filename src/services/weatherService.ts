const API_KEY = "3a2b68ab0d35881bc3410a75701292f1";


export async function getWeather(lat: number, lon: number) {
const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;


const r = await fetch(url);
return r.json();
}