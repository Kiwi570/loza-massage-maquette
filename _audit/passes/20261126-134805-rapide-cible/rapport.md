# Rapport d’audit

Projet : `loza-massage-maquette` · 26/11/2026 15:05:25 · 17 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404

## Résumé

- Statut : **34 échec(s)**
- Passe : `20261126-134805-rapide-cible` · version ?v=1
- Échecs : **34**
- À regarder : **25**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (10), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (5)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `lea-et-le-cabinet.html` — fichier introuvable : /assets/partage/lea-et-le-cabinet-fr.jpg
- **image de partage** — `offrir.html` — fichier introuvable : /assets/partage/offrir-fr.jpg
- **image de partage** — `soins.html` — fichier introuvable : /assets/partage/soins-fr.jpg

### textes qui se chevauchent (10)

- **textes qui se chevauchent** — `/` — div#formules > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(1) > h3.trf__nom « 3 massages » — avec ul.trf__grille > li.trf__formule.est-vu:nth-of-type(1) > p.trf__prix:nth-of-type(1) > span.trf__montant:nth-of-type(1) « 180 » _(1366×768 normal)_
- **textes qui se chevauchent** — `/` — div#formules > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(2) > h3.trf__nom « 5 massages » — avec ul.trf__grille > li.trf__formule.est-vu:nth-of-type(2) > p.trf__prix:nth-of-type(1) > span.trf__montant:nth-of-type(1) « 300 » _(1366×768 normal)_
- **textes qui se chevauchent** — `/soins` — ul.eventail > li.eventail-carte:nth-of-type(4) > a > span.eventail-nom:nth-of-type(1) « Kansa Wand » — avec ul.eventail > li.eventail-carte:nth-of-type(5) > a > span.eventail-nom:nth-of-type(1) « Pierres chaudes » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs)_
- **textes qui se chevauchent** — `/soins` — ul.eventail > li.eventail-carte:nth-of-type(5) > a > span.eventail-nom:nth-of-type(1) « Pierres chaudes » — avec ul.eventail > li.eventail-carte:nth-of-type(5) > a > span.eventail-prix:nth-of-type(2) « dès 135 € » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs)_
- **textes qui se chevauchent** — `/soins` — section#relaxant > div.conteneur.soin-grille > div.soin-visuel:nth-of-type(1) > span.soin-galet-num « 01 » — avec section#relaxant > div.conteneur.soin-grille > div.soin-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « 01 · RELAXANT » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/soins` — section#drainage > div.conteneur.soin-grille > div.soin-visuel:nth-of-type(1) > span.soin-galet-num « 03 » — avec section#drainage > div.conteneur.soin-grille > div.soin-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « 03 · DRAINAGE » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/soins` — section#pierres > div.conteneur.soin-grille > div.soin-visuel:nth-of-type(1) > span.soin-galet-num « 05 » — avec section#pierres > div.conteneur.soin-grille > div.soin-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « 05 · PIERRES CHAUDES » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/soins` — div#formules-cartes > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(1) > h3.trf__nom « 3 massages » — avec ul.trf__grille > li.trf__formule.est-vu:nth-of-type(1) > p.trf__prix:nth-of-type(1) > span.trf__montant:nth-of-type(1) « 180 » _(1366×768 normal)_
- **textes qui se chevauchent** — `/soins` — div#formules-cartes > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(2) > h3.trf__nom « 5 massages » — avec ul.trf__grille > li.trf__formule.est-vu:nth-of-type(2) > p.trf__prix:nth-of-type(1) > span.trf__montant:nth-of-type(1) « 300 » _(1366×768 normal)_
- **textes qui se chevauchent** — `/soins` — div.formules-tete:nth-of-type(1) > div.cure > p.cure-prix:nth-of-type(2) > strong « 390 € » — avec div.formules-tete:nth-of-type(1) > div.cure > p.cure-prix:nth-of-type(2) > span « 6 séances d'1 h » _(844×390 normal)_

### zone tactile sous 44 px (12)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(3) > a « Offrir » — 40 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(3) > a « Offrir » — 40 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(3) > a « Offrir » — 40 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/lea-et-le-cabinet` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/lea-et-le-cabinet` — nav > ul > li:nth-of-type(3) > a « Offrir » — 40 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/offrir` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/offrir` — nav > ul > li:nth-of-type(3) > a « Offrir » — 40 × 44 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/soins` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/soins` — nav > ul > li:nth-of-type(3) > a « Offrir » — 40 × 44 px _(844×390 normal)_

### élément recouvert (4)

- **élément recouvert** — `/` — div#formules > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(1) > h3.trf__nom « 3 massages » — par div#formules > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(1) > span.trf__tampon « CHOISIE » _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — div#formules > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(2) > h3.trf__nom « 5 massages » — par div#formules > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(2) > span.trf__tampon « CHOISIE » _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/soins` — div#formules-cartes > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(1) > h3.trf__nom « 3 massages » — par div#formules-cartes > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(1) > span.trf__tampon « CHOISIE » _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/soins` — div#formules-cartes > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(2) > h3.trf__nom « 5 massages » — par div#formules-cartes > ul.trf__grille > li.trf__formule.est-vu:nth-of-type(2) > span.trf__tampon « CHOISIE » _(390×844 normal, 1366×768 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.ouv-actions.ouv-anime:nth-of-type(2) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(844×390 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.ouv-info:nth-of-type(3) « 06 69 27 34 38 · 48140 Le Malzieu-Ville » _(844×390 normal)_

### texte sous 12 px (1)

- **texte sous 12 px** — `/offrir` — div.ccq__carte > div.ccq__carte-haut:nth-of-type(1) > span.ccq__noms:nth-of-type(2) > span.ccq__maison:nth-of-type(2) « Loza Massage » — 11.7 px _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (1)

- **clearProps « all »** — assets/js/modules/carte-cadeau-qui-se-compose.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (4)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur.formules-grille > div.formules-tete:nth-of-type(1) > figure.media.formules-image > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#reserver > div.appel-fond:nth-of-type(1) > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#venir > figure.media.venir-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### typographie française (2)

- **typographie française** — `/` — div.conteneur.lea-grille > div.lea-texte:nth-of-type(2) > blockquote.citation > p « « J'avais envie de revenir à l'essentiel, au conta » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/lea-et-le-cabinet` — div.conteneur.parcours-grille > div.parcours-visuel:nth-of-type(2) > blockquote.citation.citation--carte > p « « J'avais envie de revenir à l'essentiel, au conta » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_

### section sans visuel (5)

- **section sans visuel** — `/` — section#formules-section « FORMULES Revenir, souvent. Une carte de 3 ou 5 mas » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#ecrire « ÉCRIRE Un message pour Léa. Une question sur un so » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/offrir` — section#questions « QUESTIONS Ce qu'on demande souvent. Combien de tem » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/soins` — section#formules « FORMULES ET CURE Une carte de massages, valable 6  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/soins` — section#debut « Cinq massages, une carte courte. Réserver une séan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### photo moyenne affichée en très grand (6)

- **photo moyenne affichée en très grand** — `/lea-et-le-cabinet` — div.parcours-visuel:nth-of-type(2) > figure.media.parcours-photo > picture > img « Léa explique le déroulé d'une séance, assise à son » — lea-echange (3/5, 78 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_
- **photo moyenne affichée en très grand** — `/lea-et-le-cabinet` — div.conteneur.facon-grille > figure.media.facon-photo > picture > img « Mains de Léa sur le mollet, avant-bras tatoués » — lea-mains (3/5, 58 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_
- **photo moyenne affichée en très grand** — `/offrir` — div.conteneur.etapes-grille > figure.media.etapes-photo > picture > img « Léa ouvre un coffret au cabinet, en souriant » — lea-coffret (3/5, 78 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_
- **photo moyenne affichée en très grand** — `/offrir` — div.conteneur.etapes-grille > figure.media.etapes-photo > picture > img « Léa ouvre un coffret au cabinet, en souriant » — lea-coffret (3/5, 41 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/soins` — div.soin-visuel:nth-of-type(1) > figure.media.soin-photo > picture > img « Léa tient la main et le bras d'une cliente, gestes » — soin-drainage (3/5, 58 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_
- **photo moyenne affichée en très grand** — `/soins` — div.precautions-grille > figure.media.precautions-photo > picture > img « Brosse de soin posée sur un drap blanc, ombres de  » — brosse (3/5, 78 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/soins` — à 67 ms (différence 30 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/lea-et-le-cabinet` — écran différent à la même position après rechargement (13.3 %), voir comparaisons/rechargement-lea-et-le-cabinet-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 45 min de travail pour 115 min de budget, 2 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /contact, /lea-et-le-cabinet, /offrir, /soins.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2864 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2826 ms depuis le premier octet
- Ouverture /lea-et-le-cabinet (1366×768) : 2854 ms depuis le premier octet
- Ouverture /offrir (1366×768) : 2847 ms depuis le premier octet
- Ouverture /soins (1366×768) : 2889 ms depuis le premier octet
- Ouverture / (390×844) : 2842 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2819 ms depuis le premier octet
- Ouverture /lea-et-le-cabinet (390×844) : 2837 ms depuis le premier octet
- Ouverture /offrir (390×844) : 2842 ms depuis le premier octet
- Ouverture /soins (390×844) : 2896 ms depuis le premier octet
- Bords de l’écran : 479 images d’intro, 29 de voile et 173 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /lea-et-le-cabinet : aucune section épinglée ou plein écran.
- Tient dans l'écran /offrir : aucune section épinglée ou plein écran.
- Tient dans l'écran /soins : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 391, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 173, tâche la plus longue 0 ms
- Fluidité /lea-et-le-cabinet 1366×768 (molette) : 0 % d'images lentes sur 239, tâche la plus longue 0 ms
- Fluidité /offrir 1366×768 (molette) : 0 % d'images lentes sur 232, tâche la plus longue 0 ms
- Fluidité /soins 1366×768 (molette) : 0 % d'images lentes sur 428, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1419, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1380, tâche la plus longue 0 ms
- Fluidité /lea-et-le-cabinet 390×844 (doigt) : 0 % d'images lentes sur 1424, tâche la plus longue 0 ms
- Fluidité /offrir 390×844 (doigt) : 0 % d'images lentes sur 1417, tâche la plus longue 0 ms
- Fluidité /soins 390×844 (doigt) : 0 % d'images lentes sur 1417, tâche la plus longue 0 ms
- Vitesse / : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /lea-et-le-cabinet : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /offrir : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /soins : 0.47 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```
