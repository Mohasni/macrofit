# Extraits de code

Cinq morceaux choisis dans le vrai projet et légèrement raccourcis pour la lecture. Ils ne compilent pas seuls : le dépôt complet est privé, car MacroFit est destiné à être mis en ligne.

| Extrait | Ce qu'il montre |
|---|---|
| [`back-end/WithinLastYear.java`](back-end/WithinLastYear.java) et [`WithinLastYearValidator.java`](back-end/WithinLastYearValidator.java) | Une règle de validation réutilisable avec Bean Validation, et la gestion du fuseau horaire avec une horloge remplaçable dans les tests |
| [`back-end/CoachRemovesAthleteIT.java`](back-end/CoachRemovesAthleteIT.java) | Un test d'intégration : vraie base PostgreSQL avec Testcontainers, appels HTTP, contrôle des droits |
| [`front-end/schema.ts`](front-end/schema.ts) | Un formulaire validé avec Zod, et un type générique qui bloque la compilation si le formulaire et l'API ne correspondent plus |
| [`front-end/chart.ts`](front-end/chart.ts) et [`chart.test.ts`](front-end/chart.test.ts) | Des fonctions pures et typées pour préparer un graphique, avec leurs tests |
| [`front-end/NutrientRings.tsx`](front-end/NutrientRings.tsx) | Un composant React accessible : texte pour lecteurs d'écran, respect du réglage « moins d'animations » |
