# Loza Massage · maquette v1

Maquette du futur site de **Loza Massage** (Léa, massages bien-être au Malzieu-Ville, Lozère).
Direction « Entre pierre et peau » : fond lin, sable, espresso et caramel du logo ; Instrument Serif et Jost ; les vraies photos de la séance de Léa.

- En ligne (après déploiement) : https://loza-massage-maquette.vercel.app
- Site actuel du client : https://www.lozamassage.fr (Wix)

## Pages
Accueil · Les soins · Léa et le cabinet · Offrir (bon cadeau) · Contact (réserver, écrire, venir) · 404.
Non reprises en v1 (disponibles en v2) : le blog (3 articles), une fiche séparée par soin, les CGV.

## Ce que le client doit fournir (à compléter)
| Élément | Où | État |
|---|---|---|
| Mentions légales : éditeur (nom, statut, SIRET), directeur de publication | pied de page | à compléter |
| Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse de la politique de confidentialité de Vercel, vérifiée le 26/11/2026) | mentions légales | à compléter |
| Politique de confidentialité (formulaire de contact, bon cadeau) — le lien actuel du site mène aux CGV | pied de page, formulaire | à compléter |
| Assurance responsabilité civile professionnelle, formations ou certifications de Léa (l'à-propos actuel n'en cite aucune) | Léa et le cabinet | facultatif |
| Horaires d'ouverture du cabinet | Contact | absents : aucun statut « ouvert maintenant » n'est affiché |
| Accès et stationnement | Contact (Venir) | absents |
| Avis clients réels (Google ou SumUp) | Accueil | la section « témoignages » du site actuel est vide : aucune section d'avis dans la maquette |
| Crédit des illustrations générées (voir plus bas) | images marquées | à garder |

## Retiré ou reformulé faute d'information, et points à confirmer avec Léa
- **Prix** : toutes les durées publiées quelque part ont été reprises (relaxant et sportif 1 h, 1 h 30, 2 h ; Kansa Wand 1 h et 1 h 30 ; pierres chaudes 2 h ; drainage 1 h). Sur le site actuel, la fiche du relaxant ne montre pas le 2 h, celle du sportif non plus, et l'accueil ne montre pas le Kansa Wand 1 h 30 : à confirmer.
- **Formule 1 h 30 × 5** : le site dit « au lieu de 470 € » ; 5 × 95 € = 475 €. La maquette calcule l'économie sur le prix à l'unité (« au lieu de 475 € »).
- **Formules 3 et 5 massages** : même prix par séance (60 € ou 90 €). Aucune n'est présentée comme « plus avantageuse ».
- **Cure drainage 6 séances, 390 €** : c'est 6 × 65 €, sans remise apparente. Reprise telle quelle.
- **Formulations de santé** reformulées en sensations de bien-être (loi du 26 janvier 2016, art. L4321-1 du code de la santé publique : le massage à but thérapeutique reste réservé aux masseurs-kinésithérapeutes). Retirés : « prévention des blessures », « soutien du système de défense », « cellulite », « ballonnements ». Ajouté partout : « Massages de bien-être, sans visée thérapeutique ni médicale ».
- **Citation de l'accueil actuel** « Le bien-être n'est pas une destination à atteindre » : non reprise (auteur inconnu).
- **Photos de banque** du site actuel (randonneurs, bol tibétain, massages anonymes, image de partage Unsplash) : non reprises.

## Simulé dans la maquette (à brancher à la mise en ligne)
- Réservation : les boutons « Réserver » mènent à la vraie page SumUp Bookings de Loza (nouvel onglet).
- Formulaire de contact : simulé, rien n'est envoyé.
- Bon cadeau : composé en direct, commande simulée ; le message renvoie vers le téléphone et l'e-mail de Léa (procédure actuelle).

## À la mise en ligne définitive
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`), les mentions « à compléter », la ligne « Maquette de présentation » du pied, les formulaires simulés (les brancher à un service d'envoi).
- Garder : la mention « Illustration générée » sur les images créées par IA, et la mention bien-être sans visée thérapeutique.

## Crédits des images
- Photos : séance photo du cabinet Loza Massage (site actuel du client).
- Illustrations générées (IA, Grok), marquées « Illustration générée » : pierres de l'appel final, galets des formules, plateau de granit (page Contact), galet de la 404.

## Travailler sur la maquette
```
node outils/generer.mjs      pages HTML générées depuis donnees/ et source/ (ne jamais modifier les .html à la main)
node _audit/audit.mjs        audit standard (voir _audit/README.md)
```
Textes : `donnees/textes/fr.json` ; soins et prix : `donnees/soins.json` et `donnees/formules.json` ; images : `plan-images.json` puis le pipeline de la bibliothèque.
