const { testAuthentication } = require("./authentication-test")
const { testRestaurantSearch } = require("./restaurant-search-test")
const { testRecipeRecommendations } = require("./recipe-recommendations-test")
const { testGroceryFinder } = require("./grocery-finder-test")

async function runAllSeleniumTests() {
  console.log("🚀 Starting Selenium Test Suite...\n")

  const tests = [
    { name: "Authentication", test: testAuthentication },
    { name: "Restaurant Search", test: testRestaurantSearch },
    { name: "Recipe Recommendations", test: testRecipeRecommendations },
    { name: "Grocery Finder", test: testGroceryFinder },
  ]

  let passed = 0
  let failed = 0

  for (const { name, test } of tests) {
    try {
      console.log(`Running ${name} test...`)
      await test()
      passed++
      console.log(`✅ ${name} test passed\n`)
    } catch (error) {
      failed++
      console.error(`❌ ${name} test failed:`, error.message, "\n")
    }
  }

  console.log("📊 Test Results:")
  console.log(`✅ Passed: ${passed}`)
  console.log(`❌ Failed: ${failed}`)
  console.log(`📈 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`)

  if (failed > 0) {
    process.exit(1)
  }
}

if (require.main === module) {
  runAllSeleniumTests().catch(console.error)
}

module.exports = { runAllSeleniumTests }
