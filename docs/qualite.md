# Qualité

## Les tests

Résultats à la fin du sprint 6 (décembre 2026), sans échec :

| Niveau | Outil | Nombre | Ce qu'il prouve |
|---|---|---|---|
| Unitaire, API | JUnit, Mockito | 203 | Les calculs et les règles |
| Intégration, API | Testcontainers, MockMvc | 224 | Les routes, les droits et la vraie base |
| Composants, interface | Vitest, Testing Library | 254 | Les écrans et leurs états |
| Navigateur | Playwright | 213 | Les parcours complets, sur téléphone et ordinateur |

Chaque fonctionnalité suit le même ordre : API et tests, appel réel, écran, puis vérification dans le navigateur.

## La sécurité

Une application de nutrition traite des données de santé. À la fin de chaque sprint, l'application est attaquée **en local**, puis les attaques utiles deviennent des tests permanents.

- **Cloisonnement** : un athlète ne voit que ses données, un coach que celles de ses athlètes actifs. Une ressource interdite ne révèle pas qu'elle existe.
- **Identité** : elle vient toujours du jeton vérifié, jamais d'une valeur envoyée par le navigateur.
- **Validation** : chaque saisie est contrôlée par l'API, même si l'écran l'a déjà fait.
- **Analyses automatiques** : OWASP ZAP sur l'application, Trivy et npm audit sur les dépendances.
- **Secrets** : aucun secret réel dans le code.

Les rapports détaillés ne sont pas publiés.

## L'accessibilité

- Contrastes mesurés selon les règles WCAG pendant la conception des écrans.
- Les graphiques ont un équivalent en texte pour les lecteurs d'écran ([extrait](../extraits/front-end/NutrientRings.tsx)).
- Les animations s'arrêtent si l'utilisateur a demandé « moins d'animations ».
- Les messages d'erreur disent quoi corriger et mènent au champ concerné.

## La performance

Le premier fichier JavaScript chargé est passé de **1 203 à 402 ko** en chargeant chaque page seulement à son ouverture.
