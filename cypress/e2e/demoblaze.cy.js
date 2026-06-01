describe("DemoBlaze E2E flow", () => {
  it("registers user, logs in and adds Samsung Galaxy s6 to cart", () => {
    const username = `testuser_${Date.now()}`;
    const password = "Test12345!";

    cy.visit("https://www.demoblaze.com/");

    cy.window().then((win) => {
      cy.stub(win, "alert").as("alert");
    });

    // REGISTRATION
    cy.get("#signin2").should("be.visible").click();

    cy.get("#sign-username", { timeout: 10000 })
      .should("be.visible")
      .clear()
      .type(username);

    cy.get("#sign-password")
      .should("be.visible")
      .clear()
      .type(password);

    cy.get("#signInModal")
      .contains("button", "Sign up")
      .click();

    cy.get("@alert", { timeout: 10000 }).should("have.been.called");

    cy.wait(1000);
    cy.reload();

    // LOGIN
    cy.get("#login2", { timeout: 10000 })
      .should("be.visible")
      .click();

    cy.get("#loginusername", { timeout: 10000 })
      .should("be.visible")
      .clear()
      .type(username);

    cy.get("#loginpassword")
      .should("be.visible")
      .clear()
      .type(password);

    cy.get("#logInModal")
      .contains("button", "Log in")
      .click();

    cy.get("#logout2", { timeout: 15000 })
      .should("be.visible");

    cy.get("#nameofuser", { timeout: 15000 })
      .should("be.visible")
      .and("contain", username);

    // OPEN PRODUCT PAGE
    cy.contains("a.hrefch", "Samsung galaxy s6", { timeout: 15000 })
      .should("be.visible")
      .click();

    cy.url({ timeout: 10000 }).should("include", "prod.html");

    cy.contains("h2", "Samsung galaxy s6", { timeout: 15000 })
      .should("be.visible");

    // ADD TO CART
    cy.get(".btn.btn-success.btn-lg", { timeout: 15000 })
      .should("be.visible")
      .and("contain", "Add to cart")
      .click();

    cy.get("@alert", { timeout: 10000 }).should("have.been.called");

    // VERIFY CART
    cy.get("#cartur", { timeout: 10000 })
      .should("be.visible")
      .click();

    cy.contains("td", "Samsung galaxy s6", { timeout: 15000 })
      .should("be.visible");
  });
});
