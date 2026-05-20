class Login {
  navigateUrl() {
    cy.visit("https://gittiğin-site-adresi.com");
  }

  checkTitle(text) {
    cy.title().should("eq", text);
  }

  checkEmailField() {
    cy.get("#user_email").should("be.visible").and("exist");
  }

  checkPasswordField() {
    cy.get("#user_password").should("be.visible").and("exist");
  }

  checkLoginButton() {
    cy.get(".next-ljphuq5").should("be.visible").and("exist");
  }

  typeEmail(email) {
    cy.get("#user_email").type(email);
  }

  typePassword(password) {
    cy.get("#user_password").type(password);
  }

  clickLoginButton() {
    cy.get(".next-ljphuq5").click();
  }
}

export default new Login();