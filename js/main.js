import { initialiser, ajouter_plante, plantes, liste_plantes , supprimerPlante , demarrerModification} from "./ui.js";
import { verifier_champs, formulaire } from "./validation.js";

// afficher toutes les cartes au recharge de la page
await initialiser();

// Validation des champs du formulaire
formulaire.addEventListener('input', () => {
    verifier_champs()
});

// enregistrer une plante ajoutée
formulaire.addEventListener('submit', (e) => {
    e.preventDefault()
    if (verifier_champs()) {
        ajouter_plante();
        formulaire.reset();
        initialiser();
    }

});


//Modifier ou supprimer une plante
liste_plantes.addEventListener('click', (e) => {
    let btn_modifier = e.target.closest("[data-action='modifier']");
    let btn_supprimer=e.target.closest("[data-action='supprimer']");


    // if (!btn_modifier) {
    //     return
    // };

    // if(!btn_supprimer){
    //     return;
    // };


    if (btn_modifier) {
        let id_modifier = btn_modifier.dataset.id;
        // console.log(id_modifier);
        let id =plantes.find(plante=>plante.id===id_modifier).id;
        // console.log(id);
        demarrerModification(id);
    };

    if(btn_supprimer){
        let id_supprimer= btn_supprimer.dataset.id;

        let id =plantes.find(plante=>plante.id===id_supprimer).id;
        supprimerPlante(id);
    }
})