# Rapport d’audit

Projet : `loza-massage-maquette` · 30/11/2026 15:22:01 · 1 min · 3 page(s) · audit standard ciblé sur /,/contact,/soins (étapes : fichiers, mesures)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261130-142044-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (33), balayage (3)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-134805-rapide-cible | rapide | /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404 | toutes | 34 | 25 | 1 | échecs |
| 20261126-140720-rapide-cible-partiel | rapide | /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404 | mesures | 6 | 3 | 0 | échecs |
| 20261130-135845-standard | standard | toutes | toutes | 3 | 10 | 1 | échecs |
| **20261130-142044-standard-cible-partiel** (celle-ci) | standard | /,/contact,/soins | fichiers, mesures | 0 | 4 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (1)

- **clearProps « all »** — assets/js/modules/carte-cadeau-qui-se-compose.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### section sans visuel (2)

- **section sans visuel** — `/contact` — section#ecrire « ÉCRIRE Un message pour Léa. Une question sur un so » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/soins` — section#debut « Cinq massages, une carte courte. Réserver une séan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 45 min de travail pour 115 min de budget, 5792 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /contact, /soins.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
