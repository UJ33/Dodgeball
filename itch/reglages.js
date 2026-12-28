// Les réglages du jeu sur ta page. Change ce qu'il y a entre les guillemets, puis refais le zip.
window.REGLAGES = {

  // La pancarte au bord du terrain.
  pancarte: {
    image: "",               // le nom de ton image posée à côté de ce fichier, par exemple "pancarte.png" (1600 × 400)
    lien: "",                // l'adresse ouverte quand on clique, en https:// (facultatif)
    nom: "",                 // le nom du sponsor, affiché sous l'image du menu
    mention: "Publicité"     // le petit mot dans le coin ; "" pour l'enlever si ce n'est pas une pub
  },

  // L'adresse de ton serveur, par exemple "dodgeball.monsite.fr".
  // Tant qu'elle est vide, le jeu en ligne n'apparaît pas dans les menus.
  serveur: "",

  // false : le mode Carrière disparaît (utile si tu le gardes pour la version payante).
  carriere: true,

  // "fr", "en", ou "auto" : la langue du navigateur.
  langue: "auto",

  // Tes morceaux, posés à côté de ce fichier. Exemple : menu: ["musiques/menu.mp3"]
  musiques: { menu: [], match: [], carriere: [], finale: [] }
};
