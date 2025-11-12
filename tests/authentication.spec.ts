import { test, expect } from "@playwright/test"

test.describe("Authentication Flow", () => {
  test("should login with database user credentials", async ({ page }) => {
    await page.goto("/auth/login")

    await page.fill('[data-testid="email-input"]', "Hello@gmail.com")
    await page.fill('[data-testid="password-input"]', "Password@123")
    await page.click('[data-testid="login-button"]')

    await page.waitForURL("/", { timeout: 10000 })

    await expect(page.locator('[data-testid="user-menu"]')).toBeVisible()
    await expect(page.locator('[data-testid="welcome-message"]')).toContainText("Good")
  })

  test("should handle invalid credentials", async ({ page }) => {
    await page.goto("/auth/login")

    await page.fill('[data-testid="email-input"]', "invalid@test.com")
    await page.fill('[data-testid="password-input"]', "wrongpassword")
    await page.click('[data-testid="login-button"]')

    await page.waitForSelector(".toast", { timeout: 10000 })
    await expect(page.locator(".toast")).toContainText("Login failed")
  })

  test("should allow user to select location after login", async ({ page }) => {
    await page.goto("/auth/login")
    await page.fill('[data-testid="email-input"]', "Hello@gmail.com")
    await page.fill('[data-testid="password-input"]', "Password@123")
    await page.click('[data-testid="login-button"]')

    await page.waitForURL("**/dashboard")
    await page.waitForURL("/", { timeout: 10000 })

    // Test location selection with database location
    await page.waitForSelector('[data-testid="location-selector"]', { timeout: 10000 })
    await page.click('[data-testid="location-selector"]')
    await page.click('[data-testid="location-option-HSR Layout"]')

    await expect(page.locator('[data-testid="location-selector"]')).toContainText("HSR Layout")
    await expect(page.locator('[data-testid="location-coordinates"]')).toContainText("12.9136381, 77.6428420")
  })
})
