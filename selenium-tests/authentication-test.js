const { Builder, By, Key, until } = require("selenium-webdriver")
const assert = require("assert")

async function testAuthentication() {
  const driver = await new Builder().forBrowser("chrome").build()

  try {
    console.log("Starting authentication test...")

    await driver.get("http://localhost:3000/")

    // Click login link from homepage
    await driver.findElement(By.css('[data-testid="login-link"]')).click()

    // Wait for login page to load
    await driver.wait(until.urlContains("/auth/login"), 5000)

    // Test successful login
    await driver.findElement(By.css('[data-testid="email-input"]')).sendKeys("Hello@gmail.com")
    await driver.findElement(By.css('[data-testid="password-input"]')).sendKeys("Password@123")
    await driver.findElement(By.css('[data-testid="login-button"]')).click()

    await driver.wait(until.urlIs("http://localhost:3000/"), 10000)

    // Verify successful login by checking for user menu
    const userMenu = await driver.wait(until.elementLocated(By.css('[data-testid="user-menu"]')), 5000)
    assert(await userMenu.isDisplayed(), "User menu should be visible after login")

    const currentUrl = await driver.getCurrentUrl()
    assert(currentUrl === "http://localhost:3000/", "Should be on homepage after login")

    console.log("✓ Authentication test passed")
  } catch (error) {
    console.error("✗ Authentication test failed:", error.message)
    throw error
  } finally {
    await driver.quit()
  }
}

async function testCompleteUserFlow() {
  const driver = await new Builder().forBrowser("chrome").build()

  try {
    console.log("Starting complete user flow test...")

    // 1. Start at homepage
    await driver.get("http://localhost:3000/")

    // 2. Click login
    await driver.findElement(By.css('[data-testid="login-link"]')).click()
    await driver.wait(until.urlContains("/auth/login"), 5000)

    // 3. Login
    await driver.findElement(By.css('[data-testid="email-input"]')).sendKeys("Hello@gmail.com")
    await driver.findElement(By.css('[data-testid="password-input"]')).sendKeys("Password@123")
    await driver.findElement(By.css('[data-testid="login-button"]')).click()

    // 4. Verify redirect to homepage
    await driver.wait(until.urlIs("http://localhost:3000/"), 10000)
    await driver.wait(until.elementLocated(By.css('[data-testid="user-menu"]')), 5000)

    // 5. Navigate to restaurants page
    await driver.get("http://localhost:3000/restaurants")

    // 6. Verify Home button exists and works
    const homeButton = await driver.findElement(By.xpath("//button[contains(text(), 'Home')]"))
    assert(await homeButton.isDisplayed(), "Home button should be visible on restaurants page")

    await homeButton.click()
    await driver.wait(until.urlIs("http://localhost:3000/"), 5000)

    // 7. Navigate to recipes page
    await driver.get("http://localhost:3000/recipes")

    // 8. Verify Dashboard button exists and works
    const dashboardButton = await driver.findElement(By.xpath("//button[contains(text(), 'Dashboard')]"))
    assert(await dashboardButton.isDisplayed(), "Dashboard button should be visible on recipes page")

    await dashboardButton.click()
    await driver.wait(until.urlIs("http://localhost:3000/"), 5000) // Dashboard redirects to homepage

    console.log("✓ Complete user flow test passed")
  } catch (error) {
    console.error("✗ Complete user flow test failed:", error.message)
    throw error
  } finally {
    await driver.quit()
  }
}

// Run the test
if (require.main === module) {
  testAuthentication()
    .then(() => testCompleteUserFlow())
    .catch(console.error)
}

module.exports = { testAuthentication, testCompleteUserFlow }
