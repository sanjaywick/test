import { test, expect } from "@playwright/test"

test.describe("Homepage Navigation", () => {
  test("should display login and signup buttons when not authenticated", async ({ page }) => {
    await page.goto("/")

    await expect(page.getByTestId("login-link")).toBeVisible()
    await expect(page.getByText("Sign Up")).toBeVisible()
  })

  test("should navigate to login page when login button is clicked", async ({ page }) => {
    await page.goto("/")

    await page.getByTestId("login-link").click()
    await expect(page).toHaveURL("/auth/login")
  })

  test("should navigate to signup page when signup button is clicked", async ({ page }) => {
    await page.goto("/")

    await page.getByText("Sign Up").click()
    await expect(page).toHaveURL("/auth/signup")
  })

  test("should display user menu when authenticated", async ({ page }) => {
    // Mock authentication
    await page.goto("/")
    await page.evaluate(() => {
      localStorage.setItem("token", "mock-token")
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: "1",
          name: "Test User",
          email: "test@example.com",
          role: "user",
        }),
      )
    })
    await page.reload()

    await expect(page.getByTestId("user-menu")).toBeVisible()
    await expect(page.getByText("Welcome, Test User")).toBeVisible()
  })
})
