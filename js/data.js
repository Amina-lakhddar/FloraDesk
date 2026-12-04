//Charger toutes les plantes :
export async function charger_plantes() {
    let res = await fetch('./plants.json');
    if (!res.ok) {
        throw new Error("erreur lors de réccupératios des données")
    }
    let data = await res.json();
    return data.plants
};



// get les coordonnees de la ville
export async function charger_geo_ville(ville) {
    try {
        let res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&format=json`);
        if (!res.ok) {
            throw new Error("erreur lors de chargement ")
        }
        let data=await res.json();
        return data.results[0];
    }catch(e){
        console.log(error)
    }

};


// console.log(await charger_geo_ville("Safi"));

// let data=await charger_geo_ville("Safi");

// console.log(data.latitude);


//get meteo par latitude et longitude
export async function charger_meteo(latitude,longitude){
    try{
        let res=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation_probability&timezone=auto`);


        if(!res.ok){
            throw new Error("erreur lors de chargement ");
            
        }
        let data= await res.json();
        return data
    }catch(e){
        console.log(e)
    }
}

// console.log(await charger_meteo(32.29939,-9.23718));

// get meteo par ville
export async function charger_meteo_ville(ville){
    let geo=await charger_geo_ville(ville);
    let longitude= geo.longitude;
    let latitude=geo.latitude;

    let meteo=await charger_meteo(latitude,longitude)
    return meteo
};
// let meteo=await charger_meteo_ville("Safi")
// console.log(meteo.current.time);
// console.log(await charger_meteo_ville("Casablanca"));
// console.log(await charger_meteo_ville("Paris"));