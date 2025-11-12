// Cypress E2E Support File - Simplified

// Custom commands for authentication
Cypress.Commands.add("loginWithCredentials", (email, password) => {
  cy.visit("/auth/login")
  cy.get('[data-testid="email-input"]').type(email)
  cy.get('[data-testid="password-input"]').type(password)
  cy.get('[data-testid="login-button"]').click()
  cy.url().should("not.include", "/auth/login")
})

// Custom command for database user login
Cypress.Commands.add("loginAsTestUser", () => {
  cy.loginWithCredentials(Cypress.env("testUser").email, Cypress.env("testUser").password)
})
