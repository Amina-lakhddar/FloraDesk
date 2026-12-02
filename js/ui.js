import { charger_plantes } from "./data.js";
import { calculerKpis } from "./kpis.js";
import { formulaire, nom, nomScientific, categorie, exposition, arrosage, quantite, prix, image, verifier_champs } from "./validation.js";

// Réccupérer toutes les plantes
export let plantes = await charger_plantes();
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


// Initialiser la page 
export async function initialiser() {
    liste_plantes.innerHTML = `
        <p class="col-span-full text-center text-green-700 py-10">
            <span class="block text-3xl mb-2">🌿</span>
            Chargement des plantes en cours...
        </p>
    `;

    try {
        affiches_plantes(plantes);
        afficherKpis(plantes);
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
export async function ajouter_plante() {

    let plante = {
        id: Date.now(),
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
    formulaire.reset();
    affiches_plantes(plantes);
    afficherKpis(plantes);
    const message_form = document.getElementById("form-message");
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
    // console.log(plante_supprimee)
    let confirmation = confirm(`Supprimer « ${plante_supprimee.name} » ?`);

    if (confirmation) {
        plantes = plantes.filter(plante => plante.id !== id);
        // console.log(plantes);
        initialiser();
        alert("Plante supprimée avec succées.")
    }
};


// Fonction pour modifier une plante 
export function demarrerModification(id) {
    let plante_modifier = plantes.find(plante => plante.id === id);
    // console.log(plante_modifier);
    // nom, nomScientific, categorie, exposition, arrosage, quantite, prix, image


    // Remlire le formulaire
    nom.value = plante_modifier.name;
    nomScientific.value = plante_modifier.scientificName;
    categorie.value = plante_modifier.category;
    exposition.value = plante_modifier.exposition;
    arrosage.value = plante_modifier.watering;
    quantite.value = plante_modifier.quantity;
    prix.value = plante_modifier.price;
    image.value = plante_modifier.image;

    let btn_submit = document.getElementById("submit-plante");
    btn_submit.textContent = "Modifier";
    // verifier_champs();

    // Aller vers le formulaire de modification
    formulaire.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    let nouvelle_plante = {
        name:nom.value,
        scientificName:nomScientific.value,
        category:categorie.value,
        exposition:exposition.value,
        watering:arrosage.value,
        quantity:quantite.value,
        price: prix.value,
        image:image.value
    };

    plantes=plantes.map((plante)=>{
       return  plante.id===id ? {...plante,...nouvelle_plante}:plante
    });
    formulaire.reset();
    affiches_plantes(plantes);
    afficherKpis(plantes);
    const message_form = document.getElementById("form-message");
    message_form.textContent = "Plante modifiée avec succès !";
    message_form.classList.add("message_ajout");
    btn_submit.textContent = "Ajouter";
}