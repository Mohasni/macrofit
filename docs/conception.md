# Conception

Aucune ligne de code avant que le besoin soit clair. La conception suit sept étapes, chacune validée avant la suivante :

```mermaid
flowchart LR
    A[Besoins] --> B[Cahier des charges] --> C[Personas] --> D[Arborescence]
    D --> E[User stories] --> F[Modèle de données] --> G[Cas d'utilisation]
    G --> H[Charte et maquettes] --> I[Développement par sprint]
```

## Les utilisateurs

| Persona | Situation | Ce qu'il lui faut |
|---|---|---|
| **Lina, 23 ans**, athlète | Musculation 4 fois par semaine, alterne sèche et prise de masse | Connaître ses cibles sans calculer, noter un repas en quelques secondes, voir ses progrès |
| **Karim, 35 ans**, coach | Suit une dizaine d'athlètes entre tableurs et messageries | Tout voir au même endroit, repérer ceux qui décrochent, donner du feedback |
| **Marc**, administrateur | Fait tourner la plateforme | Gérer les comptes et garder un service sain |

## Le périmètre

Le projet est découpé en quatre lots, du plus indispensable au plus avancé. Chaque user story est classée avec la méthode MoSCoW (Must, Should, Could).

| Lot | Contenu | État |
|---|---|---|
| 1. Socle | Comptes, profil, cibles, journal, poids, graphiques | Codé |
| 2. Coaching | Invitations, effectif, alertes, commentaires, plans, messagerie, administration | Codé |
| 3. Recettes | Création, partage, semaine de repas, liste de courses | Codé |
| 4. Mobile | Compagnon React Native pour l'athlète | Codé, à essayer sur un vrai téléphone |

Chaque user story porte ses critères d'acceptation. Une story n'est finie que si chaque critère est prouvé par un test. Exemple :

> **En tant que** coach, **je veux** retirer un athlète de mon effectif.
> - Une confirmation est demandée.
> - Après confirmation, le coach n'a plus aucun accès aux données de l'athlète.
> - Un autre coach reçoit la même réponse que si l'athlète n'existait pas.

Le test correspondant est dans les [extraits](../extraits/back-end/CoachRemovesAthleteIT.java).

## Le modèle de données

Vue simplifiée du domaine :

```mermaid
erDiagram
    UTILISATEUR ||--o| PROFIL : "possède"
    UTILISATEUR ||--o{ PESEE : "enregistre"
    UTILISATEUR ||--o{ PHASE : "suit"
    UTILISATEUR ||--o{ ENTREE_JOURNAL : "note"
    ALIMENT ||--o{ ENTREE_JOURNAL : "est mangé dans"
    UTILISATEUR ||--o{ RELATION_COACHING : "participe à"
    RELATION_COACHING ||--o{ COMMENTAIRE : "permet"
    UTILISATEUR ||--o{ PLAN_TYPE : "crée (coach)"
    PLAN_TYPE ||--o{ ASSIGNATION : "est donné par"
    UTILISATEUR ||--o{ RECETTE : "crée"
    RECETTE ||--o{ INGREDIENT : "contient"
    ALIMENT ||--o{ INGREDIENT : "compose"
    UTILISATEUR ||--o{ REPAS_PLANIFIE : "prévoit"
    RELATION_COACHING ||--o| CONVERSATION : "ouvre"
    CONVERSATION ||--o{ MESSAGE : "contient"
```

Trois décisions importantes :
- **Des nombres exacts partout.** Les quantités sont stockées en décimal exact, jamais en virgule flottante, pour que les totaux soient toujours reproductibles.
- **L'historique ne se réécrit pas.** Changer d'objectif ferme la phase en cours et en ouvre une nouvelle : un ancien jour reste comparé à la cible de l'époque.
- **La base protège aussi les règles.** Une seule phase active, une seule pesée par jour : ces règles sont vérifiées par l'API et par des contraintes PostgreSQL.

## La charte et les maquettes

La direction visuelle s'inspire de la table et de l'étiquette nutritionnelle : fond papier, encre sombre, une couleur par nutriment. L'élément signature est l'assiette, dessinée en anneaux sur le tableau de bord.

| Rôle | Choix |
|---|---|
| Titres et grands chiffres | Young Serif |
| Interface | Hanken Grotesk |
| Notes du coach | Caveat |
| Couleurs des nutriments | Betterave (protéines), miel (glucides), olive (lipides) |

Tous les écrans sont maquettés avant d'être codés, avec leurs états : vide, chargement, erreur, succès. Chaque écran terminé est comparé à sa maquette en version téléphone et ordinateur.
