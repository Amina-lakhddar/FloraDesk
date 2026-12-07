# 🌿 FloraDesk

**FloraDesk** est une application web de gestion d'inventaire pour une pépinière. Elle permet de gérer les plantes, suivre les quantités en stock et consulter les conditions météorologiques d'une ville.

## ✨ Fonctionnalités

- Ajouter, modifier et supprimer des plantes.
- Afficher les plantes sous forme de cartes.
- Rechercher une plante par son nom commun ou scientifique.
- Filtrer les plantes par catégorie.
- Trier les plantes par nom, prix ou quantité.
- Paginer l'affichage avec les boutons Previous et Next.
- Afficher les statistiques de l'inventaire :
  - Nombre de références.
  - Quantité totale en stock.
  - Valeur totale de l'inventaire.
- Détecter les stocks critiques.
- Consulter la météo d'une ville.
- Sauvegarder les données avec LocalStorage.

## 🛠️ Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript (Vanilla JS)
- LocalStorage
- Open-Meteo API

## 📁 Structure du projet

```text
FloraDesk/
│
├── js/
│   ├── data.js
│   ├── kpis.js
│   ├── main.js
│   ├── storage.js
│   ├── ui.js
│   └── validation.js
│
├── src/
│   ├── input.css
│   └── output.css
│
├── index.html
├── plants.json
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Installation et lancement

1. Cloner le dépôt :

```bash
git clone URL_DU_DEPOT
```

2. Accéder au dossier du projet :

```bash
cd FloraDesk
```

3. Installer les dépendances :

```bash
npm install
```

4. Lancer le projet avec **Live Server** depuis VS Code.

## 🌦️ API utilisée

FloraDesk utilise l'API **Open-Meteo** pour récupérer les informations météorologiques des villes recherchées.

Site officiel : https://open-meteo.com/

## 👩‍💻 Réalisé par

**Amina Lakhddar**

Projet réalisé dans le cadre de ma formation à **YouCode UM6P**. 
