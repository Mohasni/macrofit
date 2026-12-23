# Architecture

## Vue d'ensemble

```mermaid
flowchart LR
    W["Site web<br/>React 19 + TypeScript"] -->|HTTP / JSON| API["API REST<br/>Spring Boot 4"]
    M["Application mobile<br/>React Native (à venir)"] -.-> API
    W -->|connexion| K["Keycloak<br/>identité et rôles"]
    API -->|vérifie les jetons| K
    API --> DB[("PostgreSQL 17")]
    API -->|recherche, avec cache| OFF["Open Food Facts"]
```

Le navigateur ne parle jamais directement à Open Food Facts : l'API fait l'intermédiaire. Si ce service tombe, le journal continue de marcher et l'utilisateur peut créer un aliment à la main.

## Le back-end

Le code est rangé **par domaine** (journal, coaching, poids…), et chaque domaine suit les mêmes couches :

```mermaid
flowchart LR
    C["Contrôleur<br/>HTTP et droits"] --> S["Service<br/>règles de gestion"] --> R["Repository<br/>accès aux données"]
    S -. MapStruct .-> D["DTO<br/>records Java"]
```

- Les entités JPA ne sortent jamais des services : l'API ne renvoie que des DTO.
- Toutes les erreurs ont le même format, **Problem Details** (RFC 9457), avec un message par champ invalide.
- Le schéma de la base est géré uniquement par des **migrations Liquibase**.
- La documentation OpenAPI est générée depuis le code.

## Le front-end

- **TypeScript strict**, avec des types qui suivent les DTO de l'API. Si un formulaire s'en écarte, la compilation échoue ([extrait](../extraits/front-end/schema.ts)).
- **TanStack Query** pour les données du serveur, **React Hook Form et Zod** pour les formulaires.
- **Pages chargées à la demande** : seul le code de l'écran ouvert est téléchargé.

## La connexion

L'authentification est déléguée à Keycloak avec OpenID Connect (Authorization Code et PKCE). MacroFit ne voit jamais de mot de passe.

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant W as Site web
    participant K as Keycloak
    participant A as API
    U->>W: Ouvre MacroFit
    W->>K: Redirige vers la page de connexion
    U->>K: Saisit ses identifiants
    K-->>W: Code temporaire
    W->>K: Échange le code (PKCE)
    K-->>W: Jeton d'accès de courte durée
    W->>A: Requête avec le jeton
    A->>A: Vérifie la signature et le rôle
    A-->>W: Données de cet utilisateur seulement
```

## Les choix et leurs raisons

| Choix | Pourquoi |
|---|---|
| Keycloak plutôt qu'une connexion maison | Une brique de sécurité éprouvée, réutilisable par le web et le mobile |
| Calculs dans l'API seulement | Une seule source de vérité pour tous les clients |
| PostgreSQL et décimaux exacts | Des totaux justes et reproductibles |
| Cache sur Open Food Facts | Réponses plus rapides et moins d'appels à un service public gratuit |
| Testcontainers | Les tests tournent sur la même base que la production |

## Le déploiement prévu

Cette partie n'est **pas encore réalisée**. Cible : images Docker construites et analysées par Jenkins, déployées sur Kubernetes chez AWS, avec une infrastructure décrite en Terraform.
