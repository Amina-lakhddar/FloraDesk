//Ajouter une nouvelle plante
export const formulaire = document.querySelector("#plante-form");
export const nom = document.querySelector("#nom-plante");
export const nomScientific = document.querySelector("#nom-scientifique");
export const categorie = document.querySelector("#categorie-plante");
export const exposition = document.querySelector("#exposition-plante");
export const arrosage = document.querySelector("#arrosage-plante");
export const quantite = document.querySelector("#quantite-plante");
export const prix = document.querySelector("#prix-plante");
export const image = document.querySelector("#image-plante")

// Vérifier l'es champs du formulaire
const regNom = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
const regQuntite = /^\d+$/;
const regPrix = /^\d+([.,]\d{1,2})?$/;
const regImage = /^https?:\/\/[^\s]+$/i;


//verification de nom si déjà existe  (ajout)
const message_nom = document.getElementById("error_nom");
export function verifierNom(nomSaisi, plantes, id_enCours = null) {
    return plantes.some((plante) => {
        return plante.name.trim().toLowerCase() === nomSaisi.trim().toLowerCase() && plante.id !== id_enCours;
    })
}

export function verifier_champs(plantes, id_enCours = null) {
    let valide = true;
    // verification Nom
    if (regNom.test(nom.value.trim())) {

        if (verifierNom(nom.value, plantes, id_enCours)) {
            message_nom.textContent = "Ce nom existe déjà !";
            nom.classList.remove("success");
            nom.classList.add("error");

            message_nom.classList.remove("message_success");
            message_nom.classList.add("message_error");

            valide = false;
        } else {
            message_nom.textContent = "Nom Valide !";
            nom.classList.add("success");
            nom.classList.remove("error");

            message_nom.classList.add("message_success");
            message_nom.classList.remove("message_error");
        }

    } else {
        message_nom.textContent = "Nom Invalide !";
        nom.classList.remove("success");
        nom.classList.add("error");

        message_nom.classList.remove("message_success");
        message_nom.classList.add("message_error");

        valide = false;
    }

    // Vérification catégorie
    const message_categorie = document.getElementById("message_categorie");

    if (categorie.value !== "") {
        message_categorie.textContent = "Catégorie valide !";
        categorie.classList.add("success");
        categorie.classList.remove("error");
        message_categorie.classList.add("message_success");
        message_categorie.classList.remove("message_error");
    } else {
        message_categorie.textContent = "Veuillez choisir une catégorie !";
        categorie.classList.remove("success");
        categorie.classList.add("error");
        message_categorie.classList.remove("message_success");
        message_categorie.classList.add("message_error");
        valide = false;
    }


    // Vérification exposition
    const message_exposition = document.getElementById("message_exposition");

    if (exposition.value !== "") {
        message_exposition.textContent = "Exposition valide !";
        exposition.classList.add("success");
        exposition.classList.remove("error");
        message_exposition.classList.add("message_success");
        message_exposition.classList.remove("message_error");
    } else {
        message_exposition.textContent = "Veuillez choisir une exposition !";
        exposition.classList.remove("success");
        exposition.classList.add("error");
        message_exposition.classList.remove("message_success");
        message_exposition.classList.add("message_error");
        valide = false;
    }


    // Vérification arrosage
    const message_arrosage = document.getElementById("message_arrosage");

    if (arrosage.value !== "") {
        message_arrosage.textContent = "Fréquence valide !";
        arrosage.classList.add("success");
        arrosage.classList.remove("error");
        message_arrosage.classList.add("message_success");
        message_arrosage.classList.remove("message_error");
    } else {
        message_arrosage.textContent = "Veuillez choisir une fréquence !";
        arrosage.classList.remove("success");
        arrosage.classList.add("error");
        message_arrosage.classList.remove("message_success");
        message_arrosage.classList.add("message_error");
        valide = false;
    }

    // Vérification quantité
    const message_quantite = document.getElementById("message_quantite");
    if (regQuntite.test(quantite.value.trim())) {
        message_quantite.textContent = `Quatite Valide !`;
        quantite.classList.add("success");
        quantite.classList.remove("error")

        message_quantite.classList.add("message_success");
        message_quantite.classList.remove("message_error");
    } else {
        message_quantite.textContent = "Quatite Invalide !";
        quantite.classList.remove("success");
        quantite.classList.add("error")

        message_quantite.classList.remove("message_success");
        message_quantite.classList.add("message_error");
        valide = false;
    }


    //Vérification prix

    const message_prix = document.getElementById("message_prix");
    if (regPrix.test(prix.value.trim()) && prix.value > 0) {
        message_prix.textContent = `Prix Valide !`;
        prix.classList.add("success");
        prix.classList.remove("error")

        message_prix.classList.add("message_success");
        message_prix.classList.remove("message_error");
    } else {
        message_prix.textContent = "Prix Invalide !";
        prix.classList.remove("success");
        prix.classList.add("error")

        message_prix.classList.remove("message_success");
        message_prix.classList.add("message_error");
        valide = false;
    }

    // Vérification d' image 
    const message_image = document.getElementById("message_image");
    if (image.value.trim() === "" || regImage.test(image.value.trim())) {
        message_image.textContent = `Image Valide !`;
        image.classList.add("success");
        image.classList.remove("error")

        message_image.classList.add("message_success");
        message_image.classList.remove("message_error");
    } else {
        message_image.textContent = "Image Invalide !";
        image.classList.remove("success");
        image.classList.add("error")

        message_image.classList.remove("message_success");
        message_image.classList.add("message_error");
        valide = false;
    }

    return valide;
}
