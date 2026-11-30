# Rapport d’audit

Projet : `loza-massage-maquette` · 30/11/2026 15:28:12 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261130-142206-complet-partiel` · version ?v=1
- Échecs : **4**
- À regarder : **3**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-134805-rapide-cible | rapide | /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404 | toutes | 34 | 25 | 1 | échecs |
| 20261126-140720-rapide-cible-partiel | rapide | /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404 | mesures | 6 | 3 | 0 | échecs |
| 20261130-135845-standard | standard | toutes | toutes | 3 | 10 | 1 | échecs |
| 20261130-142044-standard-cible-partiel | standard | /,/contact,/soins | fichiers, mesures | 0 | 4 | 0 | complet |
| **20261130-142206-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 4 | 3 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.ouv-info:nth-of-type(3) « 06 69 27 34 38 · 48140 Le Malzieu-Ville » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.ouv-contact-texte:nth-of-type(1) > p.ouv-info.ouv-anime:nth-of-type(3) « 25 avenue Pierre Rousset, Le Malzieu-Ville » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/lea-et-le-cabinet` — section#debut > div.ouv-lea-grille > div.ouv-lea-droite:nth-of-type(3) > p.ouv-info.ouv-anime:nth-of-type(2) « Cabinet ouvert en 2025 · sur rendez-vous » _(844×390 sansJs, 1000×560 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/lea-et-le-cabinet` — div.ouv-lea-grille > div.ouv-lea-droite:nth-of-type(3) > div.ouv-actions.ouv-anime > a.bouton « Réserver une séance (nouvel onglet) » _(1000×560 sansJs)_

## À regarder

### section sans visuel (3)

- **section sans visuel** — `/contact` — section#ecrire « ÉCRIRE Un message pour Léa. Une question sur un so » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/offrir` — section#questions « QUESTIONS Ce qu'on demande souvent. Combien de tem » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/soins` — section#debut « Cinq massages, une carte courte. Réserver une séan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /lea-et-le-cabinet : aucune section épinglée ou plein écran.
- Tient dans l'écran /offrir : aucune section épinglée ou plein écran.
- Tient dans l'écran /soins : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/contact,/lea-et-le-cabinet --seulement=fichiers,mesures
```
