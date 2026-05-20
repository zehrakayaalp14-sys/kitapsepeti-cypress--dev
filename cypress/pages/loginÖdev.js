class Login {
    visitLoginPage() {
        cy.visit('https://www.edu.goit.global/account/login');
    }

    typeEmail(email) {
        cy.get('input[name="email"]').type(email);
    }

    typePassword(password) {
        cy.get('input[name="password"]').type(password);
    }

    clickLoginButton() {
        cy.get('.eckniwg2').click();
    }

    login(email, password) {
        this.typeEmail(email);
        this.typePassword(password);
        this.clickLoginButton();
    }
}

export default new Login();