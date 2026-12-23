# MacroFit

> Application web de suivi nutritionnel pour sportifs et leurs coachs : cibles calculées, journal alimentaire, scan de code-barres, graphiques et suivi à distance.

![Tableau de bord de l'athlète](captures/tableau-de-bord.png)

**English summary.** MacroFit is a full-stack nutrition tracker for athletes and coaches, built with Java 21 / Spring Boot 4, React 19 / TypeScript, PostgreSQL and Keycloak. This repository is a showcase: design work, architecture, screenshots and a few code samples. The full source code is private because the product is meant to go live.

> **Dépôt vitrine.** Le code complet est privé, car MacroFit est destiné à être mis en ligne. On trouve ici la conception, l'architecture, des captures et quelques extraits de code choisis.

---

## En bref

| | |
|---|---|
| **Le besoin** | Un sportif veut connaître ses cibles et noter ses repas en quelques secondes ; un coach veut suivre tous ses athlètes au même endroit |
| **Utilisateurs** | Athlète, coach, administrateur |
| **Statut** | En développement : suivi de l'athlète et cœur de l'espace coach terminés |
| **Tests** | 427 côté API, 254 côté interface, 213 dans un vrai navigateur (fin du sprint 6, décembre 2026) |

## Stack technique

| Rôle | Technologies |
|---|---|
| **Back-end** | Java 21, Spring Boot 4, Spring Security (OAuth2 Resource Server), Spring Data JPA, MapStruct, Bean Validation, Caffeine |
| **Front-end** | React 19, TypeScript strict, Vite 7, Tailwind CSS 4, TanStack Query, React Hook Form, Zod, Recharts |
| **Données** | PostgreSQL 17, migrations Liquibase |
| **Authentification** | Keycloak 26, OpenID Connect avec PKCE |
| **Tests** | JUnit, Testcontainers, Vitest, Testing Library, Playwright |
| **Qualité et sécurité** | oxlint, Prettier, OWASP ZAP, Trivy, npm audit |
| **Outils** | Docker Compose, OpenAPI (springdoc), Git, GitHub Projects |

## Ce que fait l'application

**Pour l'athlète**
- cibles de calories et de macronutriments calculées selon le profil et l'objectif (prise de masse, sèche, maintien, recomposition) ;
- journal par repas, recherche d'aliments dans [Open Food Facts](https://fr.openfoodfacts.org), scan de code-barres, favoris, duplication d'un repas ou d'une journée ;
- suivi du poids et graphiques sur 7, 30 ou 90 jours, avec les phases d'entraînement affichées derrière les courbes.

**Pour le coach**
- invitation d'un athlète par email, avec accord obligatoire de l'athlète ;
- liste des athlètes avec dernière pesée, dernier repas et respect des calories sur 7 jours ;
- alerte quand un athlète décroche, cibles ajustées à distance, commentaires sur une journée, plans types.

| Espace coach | Fiche d'un athlète |
|---|---|
| ![Espace coach](captures/espace-coach.png) | ![Fiche d'un athlète](captures/fiche-athlete.png) |

L'interface s'adapte au téléphone :

![Version mobile](captures/mobile.png)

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
2. **Garder tous les calculs dans l'API.** Le site, et plus tard l'application mobile, affichent les mêmes chiffres, car aucun des deux ne les recalcule.
3. **Tester sur une vraie base PostgreSQL** avec Testcontainers, pas sur une base simulée : les contraintes et les types sont ceux de la production.

## La suite

- [x] Profil, cibles, journal alimentaire, suivi du poids
- [x] Espace coach : effectif, alertes, commentaires, plans
- [x] Administration des comptes
- [ ] Messagerie coach et athlète
- [ ] Recettes, planification de la semaine, liste de courses en PDF
- [ ] Application mobile avec React Native et Expo
- [ ] Mise en ligne : images Docker, Jenkins, Kubernetes, AWS avec Terraform

## Auteur

**Mohamed Hasni** · Concepteur Développeur d'Applications (titre RNCP niveau 6) · Licence Informatique · Objectif : Cloud et DevOps

Le sujet de départ vient de ma formation. J'ai conçu le projet, fait les choix et testé l'application. Le code est en grande partie produit par [mon agent IA](https://github.com/Mohasni/agence-ia-v2), que j'ai construit et que j'encadre.

© 2026 Mohamed Hasni, tous droits réservés. Voir [LICENSE](LICENSE).
