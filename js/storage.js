// souvegarder l inventaire
export function sauvegarder_inventaire(plantes){
    localStorage.setItem("plantes",JSON.stringify(plantes))
};

//Reccuperer l inventaire
export function Reccuperer_inventaire(){
    return JSON.parse(localStorage.getItem("plantes")) || []
};

//sauvegarder la ville selectionnée
export function sauvegarder_ville(ville){
    localStorage.setItem("ville",JSON.stringify(ville))
};


// reccuperer la ville selectionnee 
export function reccuperer_ville(){
    return JSON.parse(localStorage.getItem("ville"))|| "";
}