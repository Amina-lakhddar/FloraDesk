import {initialiser,ajouter_plante, plantes} from "./ui.js";
import { verifier_champs,formulaire} from "./validation.js";

// afficher toutes les cartes au recharge de la page
await initialiser();

// Validation des champs du formulaire
formulaire.addEventListener('input', () => {
    verifier_champs()
});

//
formulaire.addEventListener('submit', (e) => {
    e.preventDefault()
    if (verifier_champs()) {
        ajouter_plante();
        formulaire.reset();
        initialiser();
    }

});