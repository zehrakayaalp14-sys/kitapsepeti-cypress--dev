class HomePage {
    openMenu() {
        cy.get('#open-navigation-menu-mobile').click();
    }

    clickLogout() {
        cy.contains('Log out').click();
    }

    logout() {
        this.openMenu();
        this.clickLogout();
    }
}

export default new HomePage();