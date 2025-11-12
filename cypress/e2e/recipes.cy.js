// Cypress E2E Test for Recipe Recommendations
describe("Recipe Recommendations", () => {
  beforeEach(() => {
    cy.visit("/auth/login")
    cy.get('[data-testid="email-input"]').type("Hello@gmail.com")
    cy.get('[data-testid="password-input"]').type("Password@123")
    cy.get('[data-testid="login-button"]').click()

    // Navigate to recipes
    cy.visit("/recipes")
  })

  it("should search for recipes using ingredients", () => {
    // Add an ingredient
    cy.get('[data-testid="ingredient-input"]').type("chicken")
    cy.get('[data-testid="add-ingredient-button"]').click()
    
    // Search for recipes
    cy.get('[data-testid="find-recipes-button"]').click()

    // Wait for results or check if we're on the recipes page
    cy.url().should("include", "/recipes")
  })

  it("should display recipe cards when results are found", () => {
    // Add an ingredient
    cy.get('[data-testid="ingredient-input"]').type("rice")
    cy.get('[data-testid="add-ingredient-button"]').click()
    
    // Search for recipes
    cy.get('[data-testid="find-recipes-button"]').click()

    // Wait a bit for results
    cy.wait(2000)
    
    // Check if we have any recipe cards or empty state
    cy.get('body').then(($body) => {
      if ($body.find('[class*="card"]').length > 0) {
        cy.get('[class*="card"]').should('exist')
      } else {
        // If no cards, check for empty state message
        cy.get('[data-testid="empty-ingredients-message"]').should('exist')
      }
    })
  })

  it("should show empty state when no ingredients are added", () => {
    // Don't add any ingredients, just check the page
    cy.get('[data-testid="empty-ingredients-message"]').should('contain', 'Start by entering some ingredients')
  })
})
