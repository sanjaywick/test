// Custom commands for the LatePlate Finder app

// Import Cypress and other necessary modules
const { Cypress, cy, expect } = require("cypress")

// Authentication commands
Cypress.Commands.add("loginWithCredentials", (email, password) => {
  cy.visit("/auth/login")
  cy.get('[data-testid="email-input"]', { timeout: 10000 }).should("be.visible").type(email)
  cy.get('[data-testid="password-input"]').should("be.visible").type(password)
  cy.get('[data-testid="login-button"]').click()
  cy.url().should("not.include", "/auth/login")
})

// Location commands using actual database structure
Cypress.Commands.add("selectLocation", (locationName = "HSR Layout") => {
  cy.get('[data-testid="location-selector"]').click()
  cy.get(`[data-testid="location-option-${locationName}"]`).click()
  cy.get('[data-testid="location-selector"]').should("contain", locationName)
})

// Recipe commands using actual database structure
Cypress.Commands.add("searchRecipe", (recipeName) => {
  cy.visit("/recipes")
  cy.get('[data-testid="recipe-search-input"]').type(recipeName)
  cy.get('[data-testid="search-button"]').click()
  cy.get('[data-testid="recipe-results"]').should("be.visible")
})

// Restaurant commands
Cypress.Commands.add("searchRestaurants", (location) => {
  cy.visit("/restaurants")
  if (location) {
    cy.selectLocation(location)
  }
  cy.get('[data-testid="search-restaurants-button"]').click()
  cy.get('[data-testid="restaurant-results"]').should("be.visible")
})

// Wait for API calls
Cypress.Commands.add("waitForApiCall", (alias) => {
  cy.wait(alias).then((interception) => {
    expect(interception.response.statusCode).to.be.oneOf([200, 201, 204])
  })
})
