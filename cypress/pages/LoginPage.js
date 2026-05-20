class LoginPage {

  loginIcon = '#header-account > .custom-user'
  emailInput = '#header-email'
  passwordInput = 'input[type="password"]'

  loginButtonText = 'Giriş Yap'
  forgotPasswordText = 'Şifremi Unuttum'
  rememberMeText = 'Beni Hatırla'
  registerText = 'Kayıt Ol'

  visit() {
    cy.visit('https://www.kitapsepeti.com/')
  }

  closePopups() {
    cy.get('body').then(($body) => {
      if ($body.text().includes('Tümünü Kabul Et')) {
        cy.contains('Tümünü Kabul Et').click({ force: true })
      }

      if ($body.find('.modal-close, .close, [class*="close"]').length > 0) {
        cy.get('.modal-close, .close, [class*="close"]')
          .first()
          .click({ force: true })
      }
    })
  }

  openLoginPopup() {
    this.closePopups()
    cy.get(this.loginIcon).click({ force: true })
  }

  checkLoginPopupOpened() {
    cy.get(this.emailInput).should('exist')
    cy.get(this.passwordInput).should('exist')
  }

  fillEmail(email) {
    cy.get(this.emailInput).type(email, { force: true })
  }

  fillPassword(password) {
    cy.get(this.passwordInput).type(password, { force: true })
  }

  clickLoginButton() {
    cy.get('#login > button, button[type="submit"], input[type="submit"]')
      .first()
      .click({ force: true })
  }

  checkLoginFormElements() {
    cy.get(this.emailInput).should('exist')
    cy.get(this.passwordInput).should('exist')
    cy.contains(this.forgotPasswordText).should('exist')
    cy.contains(this.rememberMeText).should('exist')
    cy.contains(this.loginButtonText).should('exist')
    cy.contains(this.registerText).should('exist')
  }
}

export default new LoginPage()