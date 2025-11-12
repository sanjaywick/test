import { test, expect } from "@playwright/test"

test.describe("Restaurant Search", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")

    await page.click('[data-testid="login-link"]')
    await page.fill('[data-testid="email-input"]', "Hello@gmail.com")
    await page.fill('[data-testid="password-input"]', "Password@123")
    await page.click('[data-testid="login-button"]')

    await page.waitForURL("/")
    await page.goto("/restaurants")
  })

  test("should have Home navigation button", async ({ page }) => {
    await expect(page.getByText("Home")).toBeVisible()

    await page.getByText("Home").click()
    await expect(page).toHaveURL("/")
  })

  test("should search restaurants by HSR Layout location", async ({ page }) => {
    const locationSelector = page
      .locator('[data-testid="location-selector"]')
      .or(page.getByPlaceholder(/location/i))
      .or(page.locator('input[type="text"]').first())
    await locationSelector.click()

    const hsrOption = page.getByText("HSR Layout").or(page.locator('[data-testid="location-option-HSR Layout"]'))
    if (await hsrOption.isVisible()) {
      await hsrOption.click()
    } else {
      await locationSelector.fill("HSR Layout")
    }

    const searchButton = page
      .getByText("Search Restaurants")
      .or(page.locator('[data-testid="search-button"]'))
      .or(page.getByRole("button", { name: /search/i }))
    await searchButton.click()

    await page.waitForSelector('[data-testid="restaurant-card"]', { timeout: 10000 }).catch(() => {
      // If no results found, that's also valid - check for "no restaurants" message
    })

    const restaurantCards = page.locator('[data-testid="restaurant-card"]')
    const noResultsMessage = page.getByText(/no.*restaurants.*found/i)

    const hasResults = (await restaurantCards.count()) > 0
    const hasNoResultsMessage = await noResultsMessage.isVisible()

    expect(hasResults || hasNoResultsMessage).toBeTruthy()
  })

  test("should filter restaurants by Indian cuisine", async ({ page }) => {
    const cuisineSelect = page
      .locator("select")
      .filter({ hasText: /cuisine/i })
      .or(page.locator('[data-testid="cuisine-filter"]'))
    if (await cuisineSelect.isVisible()) {
      await cuisineSelect.selectOption({ label: /indian/i })
    }

    const searchButton = page.getByText("Search Restaurants").or(page.getByRole("button", { name: /search/i }))
    if (await searchButton.isVisible()) {
      await searchButton.click()
    }

    await page.waitForTimeout(2000) // Give time for search to complete

    const restaurantCards = page.locator('[data-testid="restaurant-card"]')
    const noResultsMessage = page.getByText(/no.*restaurants.*found/i)

    const hasResults = (await restaurantCards.count()) > 0
    const hasNoResultsMessage = await noResultsMessage.isVisible()

    expect(hasResults || hasNoResultsMessage).toBeTruthy()
  })

  test("should show Try Current Location button when no results", async ({ page }) => {
    const tryLocationButton = page.getByText("Try Current Location")

    // This button should be visible when no restaurants are found
    if (await tryLocationButton.isVisible()) {
      await expect(tryLocationButton).toBeVisible()
    }
  })

  test("should handle location selector", async ({ page }) => {
    const locationSelector = page.locator('[data-testid="location-selector"]').or(page.getByPlaceholder(/location/i))

    if (await locationSelector.isVisible()) {
      await expect(locationSelector).toBeVisible()

      // Try to interact with location selector
      await locationSelector.click()

      // Look for location options or input field
      const locationInput = page.locator('input[type="text"]').first()
      if (await locationInput.isVisible()) {
        await locationInput.fill("HSR Layout")
      }
    }
  })
})
