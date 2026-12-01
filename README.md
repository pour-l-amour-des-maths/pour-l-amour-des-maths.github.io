# Pour l'amour des maths — site de présentation

Site statique HTML/CSS/JavaScript, prêt à publier sur GitHub Pages.

## Fichiers
- `index.html` : contenu et structure de la page
- `style.css` : identité visuelle responsive
- `script.js` : menu mobile, slogan animé et préparation d'un e-mail de contribution

## Publication sur GitHub Pages
1. Créez un dépôt GitHub (par exemple `pourlamourdesmaths`).
2. Déposez les trois fichiers (`index.html`, `style.css`, `script.js`) à la racine du dépôt. Le README peut également être conservé.
3. Dans **Settings → Pages**, choisissez **Deploy from a branch**, puis `main` et `/ (root)`.
4. Enregistrez. GitHub Pages publiera le site à l'adresse indiquée dans les paramètres.

## Éléments à compléter avant publication
- Les dates précises et le lieu du festival sont volontairement indiqués comme « en cours de définition ».
- Le formulaire prépare un e-mail via `mailto:` sans destinataire prérempli. Lorsque l'adresse officielle sera connue, remplacez `mailto:?subject=` dans `script.js` par `mailto:adresse@domaine.fr?subject=`.
- Vérifiez les intitulés, les partenaires et les modalités de contribution au fur et à mesure de la construction du festival.

Aucune bibliothèque JavaScript externe n'est nécessaire. Les polices sont chargées depuis Google Fonts ; des polices système prendront le relais si elles ne sont pas disponibles.
