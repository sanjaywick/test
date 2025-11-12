// Cypress E2E Test for Authentication Flow
describe("Authentication Flow", () => {
  beforeEach(() => {
    cy.visit("/")
  })

  it("should register a new user successfully", () => {
    cy.visit("/auth/signup")

    // Fill registration form
    cy.get('[data-testid="email-input"]').type("newuser@test.com")
    cy.get('[data-testid="password-input"]').type("TestPass123!")
    cy.get('[data-testid="confirm-password-input"]').type("TestPass123!")

    // Submit form
    cy.get('[data-testid="signup-button"]').click()

    // Verify success
    cy.url().should("include", "/dashboard")
    cy.get('[data-testid="welcome-message"]').should("contain", "Welcome")
  })

  it("should login existing user successfully", () => {
    cy.visit("/auth/login")

    // Fill login form with actual database user
    cy.get('[data-testid="email-input"]').type("Hello@gmail.com")
    cy.get('[data-testid="password-input"]').type("Password@123")

    // Submit form
    cy.get('[data-testid="login-button"]').click()

    // Verify success - user should be redirected to main page
    cy.url().should("not.include", "/auth/login")
    cy.get('[data-testid="user-menu"]').should("be.visible")
    cy.get('[data-testid="welcome-message"]').should("contain", "Hello")
  })

  it("should show error for invalid credentials", () => {
    cy.visit("/auth/login")

    // Fill with invalid credentials
    cy.get('[data-testid="email-input"]').type("invalid@test.com")
    cy.get('[data-testid="password-input"]').type("wrongpassword")

    // Submit form
    cy.get('[data-testid="login-button"]').click()

    // Verify error message
    cy.get('[data-testid="error-message"]').should("contain", "Invalid credentials")
  })

  it("should allow user to select HSR Layout location", () => {
    cy.loginAsTestUser()
    cy.get('[data-testid="location-selector"]').click()
    cy.get('[data-testid="location-option-HSR Layout"]').click()
    cy.get('[data-testid="location-selector"]').should("contain", "HSR Layout")
    cy.get('[data-testid="location-coordinates"]').should("contain", "12.9136381, 77.6428420")
  })
})
