//Charger toutes les plantes :
export async function charger_plantes(){
    let res= await fetch('../plants.json');
    if(!res.ok){
        throw new Error("erreur lors de réccupératios des données")
    }
    let data=await res.json();
    return data.plants
}