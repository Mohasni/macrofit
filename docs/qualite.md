# Qualité

## Les tests

Résultats au 25 décembre 2026 :

| Niveau | Outil | Nombre | Ce qu'il prouve |
|---|---|---|---|
| Unitaire, API | JUnit, Mockito | 374 | Les calculs et les règles |
| Intégration, API | Testcontainers, MockMvc | 492 | Les routes, les droits et la vraie base |
| Composants, site | Vitest, Testing Library | 713 | Les écrans et leurs états |
| Écrans et logique, mobile | Jest, Testing Library | 260 | Les écrans de l'application mobile |
| Navigateur, site | Playwright | environ 550 | Les parcours complets, sur téléphone et ordinateur |
| Navigateur, mobile | Playwright | 52 | Les parcours de l'application mobile, dans sa version web |

Chaque fonctionnalité suit le même ordre : API et tests, appel réel, écran, puis vérification dans le navigateur. À chaque envoi sur GitHub, l'intégration continue relance les tests de l'API et du site.

**Tester ne suffit pas.** Tous les tests étaient verts quand j'ai essayé l'application, et j'ai quand même trouvé des défauts : une recette publique introuvable depuis la semaine de repas, une liste de courses juste mais incompréhensible, un export illisible. Chaque retour est devenu une user story, avec ses tests.

**Ce qui n'est pas encore prouvé :** la caméra et la connexion de l'application mobile sur un vrai téléphone.

## La sécurité

Une application de nutrition traite des données de santé. À la fin de chaque sprint, l'application est attaquée **en local**, puis les attaques utiles deviennent des tests permanents.

- **Cloisonnement** : un athlète ne voit que ses données, un coach que celles de ses athlètes actifs. Une ressource interdite ne révèle pas qu'elle existe.
- **Identité** : elle vient toujours du jeton vérifié, jamais d'une valeur envoyée par le navigateur.
- **Validation** : chaque saisie est contrôlée par l'API, même si l'écran l'a déjà fait.
- **Analyses automatiques** : OWASP ZAP sur l'application, Trivy et npm audit sur les dépendances.
- **Secrets** : aucun secret réel dans le code.

Les rapports détaillés ne sont pas publiés.

## Les données personnelles

- **Accord séparé** : l'athlète accepte le traitement de ses données de santé avant de pouvoir en enregistrer. Il peut retirer cet accord, ce qui efface ces données.
- **Export et suppression** : chacun peut récupérer ses données dans un PDF lisible, ou en JSON pour changer d'application, et supprimer son compte.
- **Durées de conservation** : un compte inactif est supprimé au bout de trois ans, après un email d'avertissement.
- **Journaux techniques** sans données personnelles.

Les textes juridiques sont des brouillons, à faire valider par un juriste avant la mise en ligne.

## L'accessibilité

- Contrastes mesurés selon les règles WCAG pendant la conception des écrans.
- Les graphiques ont un équivalent en texte pour les lecteurs d'écran ([extrait](../extraits/front-end/NutrientRings.tsx)).
- Les animations s'arrêtent si l'utilisateur a demandé « moins d'animations ».
- Les messages d'erreur disent quoi corriger et mènent au champ concerné.

## La performance

Le premier fichier JavaScript chargé est passé de **1 203 à 402 ko** en chargeant chaque page seulement à son ouverture.
