import { charger_plantes, charger_meteo_ville } from "./data.js";
import { calculerKpis } from "./kpis.js";
import { formulaire, nom, nomScientific, categorie, exposition, arrosage, quantite, prix, image } from "./validation.js";
import { sauvegarder_inventaire, Reccuperer_inventaire, reccuperer_ville } from "./storage.js";

// nom_ville = reccuperer_ville();
export var id_plante_en_cours = null;
// Réccupérer toutes les plantes
export let plantes = Reccuperer_inventaire();
if (plantes.length === 0) {
    plantes = await charger_plantes();
    sauvegarder_inventaire(plantes);
}
// Affichage des plantes 
export const liste_plantes = document.querySelector("#liste-plantes");

export async function affiches_plantes(plantes) {
    liste_plantes.innerHTML = "Chargement";
    try {
        liste_plantes.innerHTML = "";
        if (plantes.length === 0) {
            liste_plantes.innerHTML = `
                <p class="col-span-full text-center text-gray-500 py-8">
                    Aucune plante à afficher.
                </p>
            `;
            return;
        }
        return plantes.map((plante) => {
            liste_plantes.innerHTML += `<article data-id=${plante.id}>
        <div class="relative">
      ${plante.image
                    ? `<img src="${plante.image}" alt="${plante.name}" class="w-full h-48 object-cover"/>`
                    : `<div class="w-full h-48 flex items-center justify-center bg-gray-100">
       </div>`
                }
        <span class="absolute top-3 left-3 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">${plante.category}</span>
        
        ${plante.quantity < 5 ? '<span class="absolute top-3 right-3 bg-red-700 text-white px-3 py-1 rounded-full text-xs font-semibold">Stock critique</span>' : ''}
        
        </div>
        <div class="p-5">
        <h3 class="text-sm italic text-gray-500 mt-1">${plante.name}</h3>
        <p class="text-sm italic text-gray-500 mt-1">${plante.scientificName}</p>
        <div class="grid grid-cols-2 gap-3 mt-5">
            <div class="bg-gray-50 rounded-lg p-3">
                <p class="text-xs text-gray-500">Exposition</p>
                <p class="font-bold text-green-700">${plante.price} DH</p>
            </div>
        </div>
        <div class="flex gap-3 mt-5">
            <button type="button" data-action="modifier" data-id="${plante.id}" class=" btn-modifier flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition">Modifier</boutton>
            <button type="button" data-action="supprimer" data-id="${plante.id}" class=" btn-supprimer flex-1 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition">Supprimer</boutton>
        </div>
        </div>
        </article>
        `
        })
    } catch (e) {
        liste_plantes.innerHTML = `
        <div class="col-span-full rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p class="text-red-700 font-semibold">
                Une erreur est survenue !
            </p>
            <p class="text-sm text-red-600 mt-2">
                Impossible d'afficher les plantes. Vérifiez votre connexion ou réessayez.
            </p>
        </div>
    `;
    }
};

export let nom_ville = reccuperer_ville();
// Initialiser la page 
export async function initialiser() {
    liste_plantes.innerHTML = `
        <p class="col-span-full text-center text-green-700 py-10">
            <span class="block text-3xl mb-2">🌿</span>
            Chargement des plantes en cours...
        </p>
    `;

    try {
        afficher_plantes_paginees(plantes);
        afficherKpis(plantes);
        afficher_meteo(nom_ville);
    }
    catch (e) {
        liste_plantes.innerHTML = `
        <div class="col-span-full rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p class="text-red-700 font-semibold">
                Une erreur est survenue !
            </p>
            <p class="text-sm text-red-600 mt-2">
                Impossible d'afficher les plantes. Vérifiez votre connexion ou réessayez.
            </p>
        </div>
    `;
    }
}

// Fonction pour ajouter une nouvelle plante

let message_form = document.getElementById("form-message");

export async function ajouter_plante() {

    let plante = {
        id: `${Date.now()}`,
        name: nom.value,
        scientificName: nomScientific.value,
        category: categorie.value,
        exposition: exposition.value,
        watering: arrosage.value,
        quantity: Number(quantite.value),
        price: Number(prix.value),
        image: image.value
    }
    plantes = [...plantes, plante];
    sauvegarder_inventaire(plantes)
    id_plante_en_cours = null;
    formulaire.reset();
    appliquerFiltres();
    afficherKpis(plantes);
    message_form.textContent = "Plante ajoutée avec succès !";
    message_form.classList.add("message_ajout");
};

//Afficher les statistiques de dashboard
export function afficherKpis() {
    const kpi_references = document.getElementById("kpi-references");
    const kpi_quantite = document.getElementById("kpi-quantite");
    const kpi_valeur = document.getElementById("kpi-valeur");
    let statistiques = calculerKpis(plantes);
    kpi_quantite.textContent = `${statistiques.sum_quantite.toLocaleString("fr-FR")}`;
    kpi_references.textContent = `${statistiques.reference.toLocaleString("fr-FR")}`;
    kpi_valeur.textContent = `${statistiques.val_inventaire.toLocaleString("fr-FR")} Dh`

};


//Supprimer une plante
export function supprimerPlante(id) {
    let plante_supprimee = plantes.find(plante => plante.id === id);
    console.log(plante_supprimee)
    let confirmation = confirm(`Supprimer « ${plante_supprimee.name} » ?`);

    if (confirmation) {
        plantes = plantes.filter(plante => plante.id !== id);
        sauvegarder_inventaire(plantes)
        // console.log(plantes);
        appliquerFiltres();
        afficherKpis(plantes);
        alert("Plante supprimée avec succées.")
    }
};

//annuler la modification
export function annuler_modification() {
    btn_submit.textContent = "Enregistrer";
    id_plante_en_cours = null;
};

export let btn_submit = document.getElementById("submit-plante");
// Fonction pour modifier une plante 
export function demarrerModification(id) {
    let plante_modifier = plantes.find(plante => plante.id === id);

    id_plante_en_cours = id;
    // Remlire le formulaire
    nom.value = plante_modifier.name;
    nomScientific.value = plante_modifier.scientificName;
    categorie.value = plante_modifier.category;
    exposition.value = plante_modifier.exposition;
    arrosage.value = plante_modifier.watering;
    quantite.value = plante_modifier.quantity;
    prix.value = plante_modifier.price;
    image.value = plante_modifier.image;

    btn_submit.textContent = "Modifier";

    // Aller vers le formulaire de modification
    formulaire.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
};

export function modifier_plante() {
    let nouvelle_plante = {
        name: nom.value,
        scientificName: nomScientific.value,
        category: categorie.value,
        exposition: exposition.value,
        watering: arrosage.value,
        quantity: quantite.value,
        price: prix.value,
        image: image.value
    };

    plantes = plantes.map((plante) => {
        return plante.id === id_plante_en_cours ? { ...plante, ...nouvelle_plante } : plante
    });
    sauvegarder_inventaire(plantes)
    formulaire.reset();
    appliquerFiltres();
    afficherKpis(plantes);
    message_form.textContent = "Plante modifiée avec succès !";
    message_form.classList.add("message_ajout");
    btn_submit.textContent = "Enregistrer";
};



// afficher les statistique de la meteo
// let nom_ville = reccuperer_ville();


let meteo_temperature = document.getElementById("meteo-temperature");
let meteo_vent = document.getElementById("meteo-vent");
let meteo_pluie = document.getElementById("meteo-pluie");
let meteo_conseil = document.getElementById("meteo-conseil");
let ville_meteo = document.getElementById("meteo-ville");
export async function afficher_meteo(ville) {
    try {
        let meteo = await charger_meteo_ville(ville);
        ville_meteo.textContent = `${ville}`
        meteo_temperature.textContent = `${meteo.current.temperature_2m} °C`;

        meteo_vent.textContent = `${meteo.current.wind_speed_10m} km/h`;

        meteo_pluie.textContent = `${meteo.current.precipitation}`;
        let conseil_entre = conseil(meteo);
        meteo_conseil.textContent = conseil_entre;

    } catch (e) {
        meteo_conseil.textContent = "Une erreur est survenue lors du chargement de la météo.";
    }
};

function conseil(meteo) {
    let temperature = meteo.current.temperature_2m;
    let vent = meteo.current.wind_speed_10m;
    let pluie = meteo.current.precipitation;

    if (pluie > 0) {
        return "🌧️ Il pleut actuellement. Évitez d'arroser vos plantes.";
    }

    if (temperature >= 35) {
        return "☀️ Forte chaleur ! Arrosez vos plantes tôt le matin et évitez le soleil direct.";
    }

    if (temperature <= 5) {
        return "❄️ Température basse ! Protégez vos plantes du froid.";
    }

    if (vent >= 30) {
        return "💨 Vent fort ! Protégez vos plantes et évitez de les laisser exposées.";
    }

    return "🌿 Conditions favorables ! Continuez votre entretien habituel.";

}


// Récupérer les éléments HTML
let recherche_plante = document.getElementById("recherche-plante");
let filtre_categorie = document.getElementById("filtre-categorie");
let tri_plantes = document.getElementById("tri-plantes");

// Rechercher par nom commun ou scientifique
export function chercher_nom(liste, nom) {
    return liste.filter(elem => {
        return elem.name.trim().toLowerCase().includes(nom.trim().toLowerCase()) ||
            elem.scientificName.trim().toLowerCase().includes(nom.trim().toLowerCase());
    });
}

// Filtrer les plantes par catégorie
export function filter_categorie(liste, categorie) {
    return liste.filter(plante =>
        plante.category.toLowerCase().includes(categorie.toLowerCase())
    );
}

// Combiner recherche et filtrage
export function filtrer_chercher_plante(liste, nom, categorie, ordre) {
    let resultat = [...liste];

    if (nom !== "") {
        resultat = chercher_nom(resultat, nom);
    }

    if (categorie !== "toutes") {
        resultat = filter_categorie(resultat, categorie);
    }

    if (ordre !== "") {
        console.log("ordre")
        resultat = trier_plante(resultat, ordre)
    }
    return resultat;
}

// Appliquer les filtres
export function appliquerFiltres() {
     let nom_cherche = recherche_plante.value.trim();
    let categorie_selected = filtre_categorie.value;
    let tri_selected = tri_plantes.value;

    liste_filtrees = filtrer_chercher_plante(
        plantes,
        nom_cherche,
        categorie_selected,
        tri_selected
    );

    page_actuel = 1;

    afficher_plantes_paginees(liste_filtrees);
};

// trier par nom (A-Z)
export function trier_nom_croissant(liste) {
    return liste.sort((a, b) =>
        a.name.localeCompare(b.name)
    )
};

// trier par nom (Z-A)
export function trier_nom_decroissant(liste) {
    return liste.sort((a, b) => {
        return b.name.localeCompare(a.name)
    })
};

//trier par prix croissant
export function trier_prix_croissant(liste) {
    return liste.sort((a, b) => {
        return a.price - b.price
    })
};

//trier par prix decroissant
export function trier_prix_decroissant(liste) {
    return liste.sort((a, b) => {
        return b.price - a.price
    })
};

//trie par quantite croissant
export function trier_quantite_croissant(liste) {
    return liste.sort((a, b) => {
        return a.quantity - b.quantity
    })
};

//trier par quantite decroissant
export function trier_quantite_decroissant(liste) {
    return liste.sort((a, b) => {
        return b.quantity - a.quantity
    })
};

// triage des plantes 
export function trier_plante(liste, ordre) {
    let resultat = liste
    if (ordre === "nom-asc") {
        resultat = trier_nom_croissant(liste)
    }
    if (ordre === "nom-desc") {
        resultat = trier_nom_decroissant(liste)
    }
    if (ordre === "prix-asc") {
        resultat = trier_prix_croissant(liste)
    }
    if (ordre === "prix-desc") {
        resultat = trier_prix_decroissant(liste)
    };
    if (ordre === "quantite-asc") {
        resultat = trier_quantite_croissant(liste)
    };
    if (ordre === "quantite-desc") {
        resultat = trier_quantite_decroissant(liste)
    }
    return resultat;
};


// Pagination
let page_actuel = 1;
let plantes_par_page = 6;
let liste_filtrees = plantes;

// Boutons
export let btn_previous = document.getElementById("previous");
export let btn_next = document.getElementById("next");


function paginer_plantes(liste) {
    let debut = (page_actuel - 1) * plantes_par_page;
    let fin = debut + plantes_par_page;

    return liste.slice(debut, fin);
}

// Afficher les plantes 
export function afficher_plantes_paginees(liste) {

    let nombre_pages = Math.ceil(liste.length / plantes_par_page);

    if (nombre_pages === 0) {
        page_actuel = 1;
    } else if (page_actuel > nombre_pages) {
        page_actuel = nombre_pages;
    }

    let resultat = paginer_plantes(liste);

    affiches_plantes(resultat);
    if(page_actuel === 1){
        btn_previous.disabled=true;
    }
    if(page_actuel >= nombre_pages || nombre_pages === 0){
        btn_next.disabled = true
    }
}

export function page_precedente() {
    if (page_actuel > 1) {
        page_actuel--;
        afficher_plantes_paginees(liste_filtrees);
    }
}

export function page_suivante() {
    let nombre_pages = Math.ceil(liste_filtrees.length / plantes_par_page);

    if (page_actuel < nombre_pages) {
        page_actuel++;
        afficher_plantes_paginees(liste_filtrees);
    }
}
