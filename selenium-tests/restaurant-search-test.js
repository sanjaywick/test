const { Builder, By, Key, until } = require("selenium-webdriver")
const assert = require("assert")

async function testRestaurantSearch() {
  const driver = await new Builder().forBrowser("chrome").build()

  try {
    console.log("Starting restaurant search test...")

    // Login first
    await driver.get("http://localhost:3000/auth/login")
    await driver.findElement(By.css('[data-testid="email-input"]')).sendKeys("Hello@gmail.com")
    await driver.findElement(By.css('[data-testid="password-input"]')).sendKeys("Password@123")
    await driver.findElement(By.css('[data-testid="login-button"]')).click()

    // Navigate to restaurants
    await driver.get("http://localhost:3000/restaurants")

    // Wait for page to load and check if location selector is present
    await driver.wait(until.elementLocated(By.css('select')), 10000)
    
    // Test cuisine filter (select Italian from dropdown)
    const cuisineSelect = await driver.findElement(By.css('select'))
    await cuisineSelect.click()
    
    // Find and select Italian option
    const italianOption = await driver.findElement(By.xpath("//option[text()='🍝 Italian']"))
    await italianOption.click()
    
    // Scroll to make sure the button is visible and clickable
    await driver.executeScript("window.scrollTo(0, document.body.scrollHeight);")
    await driver.sleep(1000)
    
    // Click the search button using JavaScript to avoid click interception
    const searchButton = await driver.findElement(By.xpath("//button[contains(text(), 'Search Restaurants')]"))
    await driver.executeScript("arguments[0].click();", searchButton)

    // Wait for results or loading to complete
    await driver.sleep(3000)

    // Check if restaurants are displayed (look for restaurant cards or no results message)
    const restaurantCards = await driver.findElements(By.css('.group'))
    const noResultsMessage = await driver.findElements(By.xpath("//h3[contains(text(), 'No night restaurants found')]"))
    
    // Either we have results or we have a no results message - both are valid
    assert(restaurantCards.length > 0 || noResultsMessage.length > 0, "Should display restaurant results or no results message")

    console.log("✓ Restaurant search test passed")
  } catch (error) {
    console.error("✗ Restaurant search test failed:", error.message)
    throw error
  } finally {
    await driver.quit()
  }
}

module.exports = { testRestaurantSearch }
