package fr.mohasni.macrofit.coaching;

// imports retirés pour la lecture

/** Un coach retire un athlète de son effectif : il perd l'accès, et un autre coach n'apprend rien. */
@SpringBootTest
@AutoConfigureMockMvc
@Import(TestcontainersConfiguration.class) // vraie base PostgreSQL, démarrée pour le test
class CoachRemovesAthleteIT {

    @Autowired
    MockMvc mvc;

    Long athleteId; // préparé avant chaque test (relation active avec le coach Karim)

    @Test
    void removingTheAthleteEndsTheRelationAndTheCoachLosesTheAccess() throws Exception {
        assertThat(karimList()).contains("Démo 6");

        mvc.perform(delete("/api/coach/athletes/" + athleteId).with(TestTokens.karim()))
                .andExpect(status().isNoContent());

        assertThat(relationStatus()).isEqualTo("ENDED");
        assertThat(karimList()).doesNotContain("Démo 6").contains("Lina");
    }

    @Test
    void anotherCoachCannotRemoveTheAthleteAndLearnsNothing() throws Exception {
        mvc.perform(delete("/api/coach/athletes/" + athleteId).with(TestTokens.coachDemo2()))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.detail").value(CoachingService.UNKNOWN_ATHLETE));

        assertThat(relationStatus()).isEqualTo("ACTIVE");
    }

    @Test
    void athleteGets403AndAnonymousGets401() throws Exception {
        mvc.perform(delete("/api/coach/athletes/" + athleteId).with(TestTokens.demo6()))
                .andExpect(status().isForbidden());
        mvc.perform(delete("/api/coach/athletes/" + athleteId)).andExpect(status().isUnauthorized());
    }

    // karimList() et relationStatus() : lecture de l'API et de la base, retirées ici
}
