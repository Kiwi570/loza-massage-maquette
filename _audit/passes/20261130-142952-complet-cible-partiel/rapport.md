# Rapport d’audit

Projet : `loza-massage-maquette` · 30/11/2026 15:35:42 · 6 min · 6 page(s) · audit complet ciblé sur /,/404,/contact,/lea-et-le-cabinet,/soins,/offrir (étapes : fichiers, mesures)

## Résumé

- Statut : **15 échec(s)**
- Passe : `20261130-142952-complet-cible-partiel` · version ?v=1
- Échecs : **15**
- À regarder : **5**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-134805-rapide-cible | rapide | /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404 | toutes | 34 | 25 | 1 | échecs |
| 20261126-140720-rapide-cible-partiel | rapide | /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404 | mesures | 6 | 3 | 0 | échecs |
| 20261130-135845-standard | standard | toutes | toutes | 3 | 10 | 1 | échecs |
| 20261130-142044-standard-cible-partiel | standard | /,/contact,/soins | fichiers, mesures | 0 | 4 | 0 | complet |
| 20261130-142206-complet-partiel | complet | toutes | mesures, ecran | 4 | 3 | 0 | échecs |
| **20261130-142952-complet-cible-partiel** (celle-ci) | complet | /,/404,/contact,/lea-et-le-cabinet,/soins,/offrir | fichiers, mesures | 15 | 5 | 0 | échecs |

## Échecs

### texte coupé (6)

- **texte coupé** — `/` — ul.ouv-bande-liste > li:nth-of-type(1) > a > span.ouv-bande-num « 01 » — coupé par section#debut > nav.ouv-bande « 01 RELAXANT 02 SPORTIF 03 DRAINAGE 04 KANSA WAND 0 » _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_
- **texte coupé** — `/` — nav.ouv-bande > ul.ouv-bande-liste > li:nth-of-type(1) > a « 01 RELAXANT » — coupé par section#debut > nav.ouv-bande « 01 RELAXANT 02 SPORTIF 03 DRAINAGE 04 KANSA WAND 0 » _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_
- **texte coupé** — `/` — ul.ouv-bande-liste > li:nth-of-type(2) > a > span.ouv-bande-num « 02 » — coupé par section#debut > nav.ouv-bande « 01 RELAXANT 02 SPORTIF 03 DRAINAGE 04 KANSA WAND 0 » _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_
- **texte coupé** — `/` — nav.ouv-bande > ul.ouv-bande-liste > li:nth-of-type(2) > a « 02 SPORTIF » — coupé par section#debut > nav.ouv-bande « 01 RELAXANT 02 SPORTIF 03 DRAINAGE 04 KANSA WAND 0 » _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_
- **texte coupé** — `/` — ul.ouv-bande-liste > li:nth-of-type(3) > a > span.ouv-bande-num « 03 » — coupé par section#debut > nav.ouv-bande « 01 RELAXANT 02 SPORTIF 03 DRAINAGE 04 KANSA WAND 0 » _(375×667 sansJs, 390×844 sansJs)_
- **texte coupé** — `/` — nav.ouv-bande > ul.ouv-bande-liste > li:nth-of-type(3) > a « 03 DRAINAGE » — coupé par section#debut > nav.ouv-bande « 01 RELAXANT 02 SPORTIF 03 DRAINAGE 04 KANSA WAND 0 » _(375×667 sansJs, 390×844 sansJs)_

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/` — ul.ouv-bande-liste > li:nth-of-type(5) > a > span.ouv-bande-num « 05 » — avec section#cabinet > div.conteneur.lieu-grille > div.lieu-texte:nth-of-type(2) > h2.titre-section « Un lieu pour se poser. » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — nav.ouv-bande > ul.ouv-bande-liste > li:nth-of-type(5) > a « 05 PIERRES CHAUDES » — avec section#cabinet > div.conteneur.lieu-grille > div.lieu-texte:nth-of-type(2) > h2.titre-section « Un lieu pour se poser. » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — nav.ouv-bande > ul.ouv-bande-liste > li:nth-of-type(5) > a « 05 PIERRES CHAUDES » — avec div.conteneur.lieu-grille > div.lieu-texte:nth-of-type(2) > h2.titre-section > em « se poser » _(320×568 sansJs)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.ouv-info:nth-of-type(3) « 06 69 27 34 38 · 48140 Le Malzieu-Ville » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/offrir` — section#debut > div.ouv-offrir-carte > p.ouv-info.ouv-anime:nth-of-type(3) « Valable 6 mois · par e-mail ou remis au cabinet » _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_

### premier écran : titre hors de l’écran (3)

- **premier écran : titre hors de l’écran** — `/offrir` — section#debut > div.ouv-offrir-carte > h1.ouv-titre « Offrir un massage. » — haut 493 px, bas 577 px, zone 73–503 px _(320×568 sansJs)_
- **premier écran : titre hors de l’écran** — `/offrir` — section#debut > div.ouv-offrir-carte > h1.ouv-titre « Offrir un massage. » — haut 592 px, bas 635 px, zone 73–602 px _(375×667 sansJs)_
- **premier écran : titre hors de l’écran** — `/offrir` — section#debut > div.ouv-offrir-carte > h1.ouv-titre « Offrir un massage. » — haut 769 px, bas 812 px, zone 73–779 px _(390×844 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/offrir` — section#debut > div.ouv-offrir-carte > div.ouv-actions.ouv-anime > a.bouton « Composer le bon » _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (1)

- **clearProps « all »** — assets/js/modules/carte-cadeau-qui-se-compose.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### section sans visuel (3)

- **section sans visuel** — `/contact` — section#ecrire « ÉCRIRE Un message pour Léa. Une question sur un so » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/offrir` — section#questions « QUESTIONS Ce qu'on demande souvent. Combien de tem » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/soins` — section#debut « Cinq massages, une carte courte. Réserver une séan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 45 min de travail pour 115 min de budget, 5792 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/offrir --seulement=fichiers,mesures
```
