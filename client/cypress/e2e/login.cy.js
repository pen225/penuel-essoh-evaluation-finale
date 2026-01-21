describe("E2E Login -> Tasks", () => {
  it("se connecte et redirige vers /tasks avec affichage user + tâches", () => {
    cy.visit("http://localhost:5173/login");

    // Intercepts
    cy.intercept("POST", "**/auth/login").as("login");
    cy.intercept("GET", "**/tasks*").as("getTasks");
    cy.intercept("POST", "**/tasks").as("addTask");

    // Login
    cy.get("[data-cy=email]").clear().type("alice@gmail.com");
    cy.get("[data-cy=password]").clear().type("alice123"); // mets le bon mdp si différent
    cy.get("[data-cy=submit]").click();

    // ✅ Login OK (sinon 401)
    cy.wait("@login").its("response.statusCode").should("eq", 200);

    // ✅ Attendre la redirection SPA
    cy.location("pathname", { timeout: 10000 }).should("eq", "/tasks");

    // ✅ Attendre chargement des tâches
    cy.wait("@getTasks").its("response.statusCode").should("eq", 200);

    // Vérifier affichage
    cy.get("[data-cy=tasks-title]").should("contain", "Tasks: Penuel Essoh");
    cy.get("[data-cy=user-email]").should("contain", "alice@gmail.com");

    // Créer une tâche si liste vide
    cy.get("body").then(($body) => {
      if ($body.find("[data-cy=task-item]").length === 0) {
        cy.get("[data-cy=new-task]").type("Tâche Cypress");
        cy.get("[data-cy=add-task]").click();
        cy.wait("@addTask");
      }
    });

    cy.get("[data-cy=task-item]").should("have.length.greaterThan", 0);
  });
});
