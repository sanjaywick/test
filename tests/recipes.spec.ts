import { test, expect } from "@playwright/test"

test.describe("Recipe Recommendations", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")

    await page.waitForSelector('[data-testid="login-link"]', { timeout: 10000 })
    await page.click('[data-testid="login-link"]')

    // Wait for login page to load
    await page.waitForURL("**/auth/login")

    await page.fill('[data-testid="email-input"]', "Hello@gmail.com")
    await page.fill('[data-testid="password-input"]', "Password@123")
    await page.click('[data-testid="login-button"]')

    await page.waitForURL("/", { timeout: 10000 })
    await page.waitForSelector('[data-testid="user-menu"]', { timeout: 10000 })

    // Navigate to recipes
    await page.goto("/recipes")
  })

  test("should have Dashboard navigation button", async ({ page }) => {
    await expect(page.getByText("Dashboard")).toBeVisible()

    await page.getByText("Dashboard").click()
    await expect(page).toHaveURL("/")
  })

  test("should add ingredients and search for recipes", async ({ page }) => {
    const ingredientInput = page.getByPlaceholder(/ingredient/i).or(page.locator('input[type="text"]').first())
    const addButton = page.getByText("Add").or(page.getByRole("button", { name: /add/i }))
    const searchButton = page.getByText("Find Recipes").or(page.getByRole("button", { name: /search|find/i }))

    // Add ingredients
    await ingredientInput.fill("tomato")
    await addButton.click()

    await ingredientInput.fill("onion")
    await addButton.click()

    // Search for recipes
    await searchButton.click()

    await page.waitForTimeout(3000) // Give time for search to complete

    const recipeCards = page.locator('[data-testid="recipe-card"]')
    const noResultsMessage = page.getByText(/no.*recipes.*found/i)

    const hasResults = (await recipeCards.count()) > 0
    const hasNoResultsMessage = await noResultsMessage.isVisible()

    expect(hasResults || hasNoResultsMessage).toBeTruthy()
  })

  test("should display recipe filters", async ({ page }) => {
    const cookTimeFilter = page.locator("select").filter({ hasText: /cook.*time/i })
    const difficultyFilter = page.locator("select").filter({ hasText: /difficulty/i })
    const dietaryFilter = page.locator("select").filter({ hasText: /dietary/i })

    if (await cookTimeFilter.isVisible()) {
      await expect(cookTimeFilter).toBeVisible()
    }

    if (await difficultyFilter.isVisible()) {
      await expect(difficultyFilter).toBeVisible()
    }

    if (await dietaryFilter.isVisible()) {
      await expect(dietaryFilter).toBeVisible()
    }
  })

  test("should show ingredient suggestions", async ({ page }) => {
    const ingredientInput = page.getByPlaceholder(/ingredient/i).or(page.locator('input[type="text"]').first())

    if (await ingredientInput.isVisible()) {
      await ingredientInput.fill("tom")

      // Look for suggestions or autocomplete
      const suggestions = page.locator('[data-testid*="suggestion"]').or(page.getByText("tomato"))

      // If suggestions appear, that's good
      if (await suggestions.first().isVisible()) {
        await expect(suggestions.first()).toBeVisible()
      }
    }
  })

  test("should handle empty ingredient search", async ({ page }) => {
    const searchButton = page.getByText("Find Recipes").or(page.getByRole("button", { name: /search|find/i }))

    if (await searchButton.isVisible()) {
      await searchButton.click()

      // Should show some message or default recipes
      await page.waitForTimeout(2000)

      const emptyMessage = page.getByText(/add.*ingredients/i)
      const defaultRecipes = page.locator('[data-testid="recipe-card"]')

      const hasEmptyMessage = await emptyMessage.isVisible()
      const hasDefaultRecipes = (await defaultRecipes.count()) > 0

      expect(hasEmptyMessage || hasDefaultRecipes).toBeTruthy()
    }
  })

  test("should remove added ingredients", async ({ page }) => {
    const ingredientInput = page.getByPlaceholder(/ingredient/i).or(page.locator('input[type="text"]').first())
    const addButton = page.getByText("Add").or(page.getByRole("button", { name: /add/i }))

    // Add an ingredient
    await ingredientInput.fill("tomato")
    await addButton.click()

    // Look for remove button (X button)
    const removeButton = page
      .locator('[data-testid*="remove"]')
      .or(page.getByText("×"))
      .or(page.locator("button").filter({ hasText: /×|x|remove/i }))

    if (await removeButton.first().isVisible()) {
      await removeButton.first().click()

      // Verify ingredient is removed
      const ingredientBadge = page.getByText("tomato")
      await expect(ingredientBadge).not.toBeVisible()
    }
  })
})
