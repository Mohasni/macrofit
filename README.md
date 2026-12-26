# MacroFit

> Application web et mobile de suivi nutritionnel pour sportifs et leurs coachs : cibles calculées, journal alimentaire, scan de code-barres, recettes, semaine de repas et suivi à distance.

![Tableau de bord de l'athlète](captures/tableau-de-bord.png)

**English summary.** MacroFit is a full-stack nutrition tracker for athletes and coaches, built with Java 21 / Spring Boot 4, React 19 / TypeScript, React Native / Expo, PostgreSQL and Keycloak. This repository is a showcase: design work, architecture, screenshots and a few code samples. The full source code is private because the product is meant to go live.

> **Dépôt vitrine.** Le code complet est privé, car MacroFit est destiné à être mis en ligne. On trouve ici la conception, l'architecture, des captures et quelques extraits de code choisis.

---

## En bref

| | |
|---|---|
| **Le besoin** | Un sportif veut connaître ses cibles et noter ses repas en quelques secondes ; un coach veut suivre tous ses athlètes au même endroit |
| **Utilisateurs** | Athlète, coach, administrateur |
| **Statut** | Application web codée en entier, corrigée après mes premiers essais. Application mobile codée, à essayer sur un vrai téléphone. Pas encore en ligne |
| **Tests** | 866 côté API, 713 côté site, 260 côté mobile, environ 600 dans un vrai navigateur (25 décembre 2026) |

## Stack technique

| Rôle | Technologies |
|---|---|
| **Back-end** | Java 21, Spring Boot 4, Spring Security (OAuth2 Resource Server), Spring Data JPA, WebSocket (STOMP), MapStruct, Bean Validation, Caffeine, OpenPDF |
| **Front-end** | React 19, TypeScript strict, Vite 7, Tailwind CSS 4, TanStack Query, React Hook Form, Zod, Recharts, dnd-kit |
| **Mobile** | React Native, Expo, Expo Router, NativeWind, TanStack Query |
| **Données** | PostgreSQL 17, migrations Liquibase |
| **Authentification** | Keycloak 26, OpenID Connect avec PKCE |
| **Tests** | JUnit, Testcontainers, Vitest, Jest, Testing Library, Playwright |
| **Qualité et sécurité** | oxlint, Prettier, OWASP ZAP, Trivy, npm audit |
| **Intégration continue** | GitHub Actions : construction, tests et images Docker à chaque envoi |
| **Outils** | Docker Compose, OpenAPI (springdoc), Git, GitHub Projects |

## Ce que fait l'application

**Pour l'athlète**
- cibles de calories et de macronutriments calculées selon le profil et l'objectif (prise de masse, sèche, maintien, recomposition) ;
- journal par repas, recherche d'aliments dans [Open Food Facts](https://fr.openfoodfacts.org), scan de code-barres, favoris, duplication d'un repas ou d'une journée ;
- suivi du poids et graphiques sur 7, 30 ou 90 jours, avec les phases d'entraînement affichées derrière les courbes ;
- recettes personnelles ou publiques, avec notes et valeurs calculées par portion ;
- semaine de repas à organiser par glisser-déposer, avec ses recettes et celles de la bibliothèque publique ;
- liste de courses générée et exportée en PDF, qui explique d'où vient chaque quantité.

**Pour le coach**
- invitation d'un athlète par email, avec accord obligatoire de l'athlète ;
- liste des athlètes avec dernière pesée, dernier repas et respect des calories sur 7 jours ;
- alerte quand un athlète décroche, cibles ajustées à distance, commentaires sur une journée, plans types ;
- messagerie en direct avec chaque athlète, et recettes assignées à une date.

**Pour l'administrateur** : gestion des comptes et des rôles.

**Pour tous** : accord explicite avant d'enregistrer des données de santé, export de ses données dans un PDF lisible (ou en JSON) et suppression du compte.

| Semaine de repas | Liste de courses |
|---|---|
| ![Semaine de repas](captures/semaine-de-repas.png) | ![Liste de courses](captures/liste-de-courses.png) |

| Bibliothèque de recettes | Messagerie |
|---|---|
| ![Recettes](captures/recettes.png) | ![Messagerie](captures/messagerie.png) |

| Espace coach | Fiche d'un athlète |
|---|---|
| ![Espace coach](captures/espace-coach.png) | ![Fiche d'un athlète](captures/fiche-athlete.png) |

Le site s'adapte au téléphone. Une application mobile dédiée à l'athlète reprend l'essentiel :

![Application mobile : tableau de bord, scanner et courbe de poids](captures/appli-mobile.png)

*Captures de la version web de l'application mobile, à la taille d'un téléphone.*

*Toutes les personnes affichées sont fictives.*

## Explorer le dépôt

| Dossier | Contenu |
|---|---|
| [`docs/conception.md`](docs/conception.md) | Du besoin au code : personas, périmètre, règles, modèle de données, maquettes |
| [`docs/architecture.md`](docs/architecture.md) | Architecture, connexion avec Keycloak, choix techniques et raisons |
| [`docs/qualite.md`](docs/qualite.md) | Tests, sécurité, accessibilité, performance |
| [`extraits/`](extraits/) | Cinq morceaux de code commentés, Java et TypeScript |

## Trois choix que je peux expliquer

1. **Déléguer l'authentification à Keycloak** plutôt que la coder : mots de passe, sessions et réinitialisation sont gérés par un outil éprouvé.
2. **Garder tous les calculs dans l'API.** Le site et l'application mobile affichent les mêmes chiffres, car aucun des deux ne les recalcule.
3. **Tester sur une vraie base PostgreSQL** avec Testcontainers, pas sur une base simulée : les contraintes et les types sont ceux de la production.

## La suite

- [x] Profil, cibles, journal alimentaire, suivi du poids
- [x] Espace coach : effectif, alertes, commentaires, plans
- [x] Administration des comptes
- [x] Messagerie coach et athlète
- [x] Recettes, planification de la semaine, liste de courses en PDF
- [x] Données personnelles : accord, export, durées de conservation
- [x] Corrections après mes essais : recettes publiques dans la semaine, liste de courses expliquée, export en PDF, messages plus clairs
- [x] Images Docker et intégration continue avec GitHub Actions
- [x] Application mobile avec React Native et Expo : code et tests
- [ ] Essai de l'application mobile sur un vrai téléphone
- [ ] Recette finale : comparaison web et mobile, dossier de conception, version 1.0
- [ ] Mise en ligne sur AWS, avec une infrastructure décrite en Terraform

## Auteur

**Mohamed Hasni** · Concepteur Développeur d'Applications (titre RNCP niveau 6) · Licence Informatique · Objectif : Cloud et DevOps

Le sujet de départ vient de ma formation. J'ai conçu le projet, fait les choix et testé l'application. Le code est en grande partie produit par [mon agent IA](https://github.com/Mohasni/agence-ia-v2), que j'ai construit et que j'encadre.

© 2026 Mohamed Hasni, tous droits réservés. Voir [LICENSE](LICENSE).
