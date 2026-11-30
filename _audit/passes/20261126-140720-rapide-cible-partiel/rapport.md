# Rapport d’audit

Projet : `loza-massage-maquette` · 26/11/2026 15:08:12 · 1 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404 (étapes : mesures)

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261126-140720-rapide-cible-partiel` · version ?v=1
- Échecs : **6**
- À regarder : **3**
- Non lancé : **0**
- Contrôles passés : mesures (36)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-134805-rapide-cible | rapide | /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404 | toutes | 34 | 25 | 1 | échecs |
| **20261126-140720-rapide-cible-partiel** (celle-ci) | rapide | /,/soins,/lea-et-le-cabinet,/offrir,/contact,/404 | mesures | 6 | 3 | 0 | échecs |

## Échecs

### zone tactile sous 44 px (6)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/lea-et-le-cabinet` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/offrir` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/soins` — nav > ul > li:nth-of-type(4) > a « Offrir » — 38 × 44 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

## À regarder

### section sans visuel (3)

- **section sans visuel** — `/contact` — section#ecrire « ÉCRIRE Un message pour Léa. Une question sur un so » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/offrir` — section#questions « QUESTIONS Ce qu'on demande souvent. Combien de tem » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/soins` — section#debut « Cinq massages, une carte courte. Réserver une séan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Audit rapide : étapes lourdes sur /, /contact, /lea-et-le-cabinet, /offrir, /soins.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/404,/contact,/lea-et-le-cabinet,/offrir,/soins --seulement=fichiers,mesures
```
