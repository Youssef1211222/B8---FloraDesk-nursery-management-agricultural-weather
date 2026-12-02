async function getPlants() {
    const response = await fetch("./data/plants.json");
    const data = await response.json();
    return data.plants;

}
getPlants()



async function getCityCoordinates(city) {
    const cityName = encodeURIComponent(city);
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=fr&format=json`)
    const data = await response.json()
    
    if (data.results && data.results.length > 0) {
    return data.results[0]
    }else {
        return null;
    }
}

async function getWeather(latitude, longitude) {
    const latitudeN = encodeURIComponent(latitude)
    const longitudeN = encodeURIComponent(longitude)
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitudeN}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`)
    const data = await response.json()
    return data
}



