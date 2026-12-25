# Architecture

## Vue d'ensemble

```mermaid
flowchart LR
    W["Site web<br/>React 19 + TypeScript"] -->|HTTP / JSON| API["API REST<br/>Spring Boot 4"]
    M["Application mobile<br/>React Native + Expo"] -->|HTTP / JSON| API
    W <-->|messages en direct, WebSocket| API
    W -->|connexion| K["Keycloak<br/>identité et rôles"]
    M -->|connexion| K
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
- **Messagerie en direct** par WebSocket : l'API vérifie l'identité à la connexion, puis l'appartenance à chaque conversation.

## L'application mobile

Elle est faite avec **React Native et Expo**, pour l'athlète seulement. Elle utilise la même API et le même Keycloak que le site, et **ne fait aucun calcul nutritionnel** : à données égales, elle affiche les mêmes chiffres. Les jetons de connexion sont rangés dans le stockage sécurisé du téléphone.

Le code est testé automatiquement. L'essai sur un vrai téléphone reste à faire.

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

## De l'envoi du code à la mise en ligne

```mermaid
flowchart LR
    G["Envoi sur GitHub"] --> T["GitHub Actions<br/>construction et tests"] --> I["Images Docker<br/>API et site"] -.-> A["AWS avec Terraform<br/>(à venir)"]
```

- **Fait :** à chaque envoi, GitHub Actions construit l'API et le site, lance leurs tests et construit les images Docker. Toute l'application démarre aussi en local avec une seule commande Docker Compose.
- **À venir :** la mise en ligne sur AWS, avec une infrastructure décrite en Terraform.
