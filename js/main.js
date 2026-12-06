import { sauvegarder_ville } from "./storage.js";
import { initialiser, ajouter_plante, plantes, liste_plantes, supprimerPlante, demarrerModification,  modifier_plante, id_plante_en_cours, afficher_meteo, appliquerFiltres, annuler_modification, btn_previous,btn_next,afficher_plantes_paginees,page_precedente,
page_suivante} from "./ui.js";
import { verifier_champs, formulaire } from "./validation.js";

// afficher toutes les cartes au recharge de la page
await initialiser();
// Validation des champs du formulaire
formulaire.addEventListener('input', () => {
    verifier_champs(plantes, id_plante_en_cours)
});

// enregistrer une plante ajoutée
formulaire.addEventListener('submit', (e) => {
    e.preventDefault();
    if (verifier_champs(plantes, id_plante_en_cours)) {
        if (id_plante_en_cours === null) {
            ajouter_plante();
        } else {
            modifier_plante()
        }

    }
});


//Modifier ou supprimer une plante
liste_plantes.addEventListener('click', (e) => {
    let btn_modifier = e.target.closest("[data-action='modifier']");
    let btn_supprimer = e.target.closest("[data-action='supprimer']");

    if (btn_modifier) {
        let id_modifier = btn_modifier.dataset.id;
        // console.log(id_modifier);
        let id = plantes.find(plante => plante.id === id_modifier).id;
        // console.log(id);
        demarrerModification(id);
    };

    if (btn_supprimer) {
        let id_supprimer = btn_supprimer.dataset.id;
        // console.log(id_supprimer)
        // console.log(plantes[plantes.length-1])


        let obj = plantes.find(plante => plante.id === id_supprimer);
        let id = obj.id;
        supprimerPlante(id);
    }
});

//annuler la modification
let btn_annuler = document.getElementById("Annuler_formulaire");
btn_annuler.addEventListener('click', () => {
    annuler_modification()
});


//Afficher meteo 
let input_ville = document.getElementById("ville-meteo");
let meteo_form = document.getElementById("meteo-form");
meteo_form.addEventListener('submit', (e) => {
    e.preventDefault()
    let nom_ville = input_ville.value.trim().toLowerCase();
    if (!nom_ville) {
        return
    }
    sauvegarder_ville(nom_ville)
    afficher_meteo(nom_ville);
})



// affiche la plante cherchée
let recherche_plante = document.getElementById("recherche-plante");
recherche_plante.addEventListener("input", () => {
    appliquerFiltres();
});


//Afficher les plantes avec categorie
let filtre_categorie = document.getElementById("filtre-categorie");
filtre_categorie.addEventListener("change", () => {
    appliquerFiltres();
});


// trier les plantes
let tri_plantes = document.getElementById("tri-plantes");
tri_plantes.addEventListener('change', () => {
    appliquerFiltres();
})

// let arr=[{name:"zzz"},{name:"bbbb"},{name:"ddd"}]
// console.log(trier_nom_croissant(arr));


// bouttons paginnation :

btn_previous.addEventListener("click", page_precedente);

btn_next.addEventListener("click", page_suivante);





