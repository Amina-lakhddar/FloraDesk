// calculer les kpis
export function calculerKpis(liste) {

    //Références : le nombre de plantes dans l'inventaire.
    let ref = liste.length;

    //Unités en stock : la somme des quantités.
    let somme_quantite = liste.reduce((somme, elm) => {
        return somme += Number(elm.quantity);
    }, 0)

    // Valeur de l'inventaire : la somme de quantité × prix, en DH.
    let valeur_inventaire = liste.reduce((somme, elm) => {
        return somme += Number(elm.quantity) * Number(elm.price)
    }, 0)

    let objet = {
        reference: ref,
        sum_quantite: somme_quantite,
        val_inventaire: valeur_inventaire
    };

    return objet;
}