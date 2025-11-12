# LatePlate Finder - Test Execution Guide

## Quick Start Testing Procedure

### Step 1: Environment Setup
\`\`\`bash
# 1. Install all dependencies
npm install

# 2. Install testing tools
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
npm install --save-dev cypress
npm install --save-dev @playwright/test
npm install --save-dev selenium-webdriver

# 3. Install browser drivers for Playwright
npx playwright install
\`\`\`

### Step 2: Configure Environment Variables
Create `.env.local` file in root directory:
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/lateplate-test
JWT_SECRET=your-super-secret-jwt-key-for-testing
GOOGLE_PLACES_API_KEY=your-google-places-api-key
WEATHER_API_KEY=your-weather-api-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
CI=false
\`\`\`

### Step 3: Start Application
\`\`\`bash
# Start MongoDB (if using local instance)
mongod

# Start Next.js development server
npm run dev
\`\`\`
Application will be available at `http://localhost:3000`

### Step 4: Setup Test Data
\`\`\`bash
# Run the test environment setup script
npm run setup-test-data
\`\`\`

## Running Different Types of Tests

### 1. Jest Unit Tests
\`\`\`bash
# Run all unit tests
npm test

# Run tests in watch mode (recommended for development)
npm test -- --watch

# Run tests with coverage report
npm test -- --coverage

# Run specific test file
npm test -- auth.test.js

# Run tests matching pattern
npm test -- --testNamePattern="login"
\`\`\`

### 2. Cypress End-to-End Tests
\`\`\`bash
# Open Cypress interactive mode (recommended for first time)
npx cypress open

# Run all Cypress tests headlessly
npx cypress run

# Run specific test file
npx cypress run --spec "cypress/e2e/authentication.cy.js"

# Run tests in specific browser
npx cypress run --browser chrome

# Run tests with video recording
npx cypress run --record
\`\`\`

### 3. Playwright Cross-Browser Tests
\`\`\`bash
# Run all Playwright tests
npx playwright test

# Run with UI mode (interactive)
npx playwright test --ui

# Run on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run specific test file
npx playwright test tests/restaurants.spec.ts

# Show test report
npx playwright show-report

# Debug mode
npx playwright test --debug
\`\`\`

### 4. Selenium WebDriver Tests
\`\`\`bash
# Run all Selenium tests
npm run selenium-tests

# Run specific Selenium test
node selenium-tests/authentication-test.js
node selenium-tests/restaurant-search-test.js
node selenium-tests/recipe-recommendations-test.js
\`\`\`

## Manual Testing Execution

### Phase 1: Authentication Testing (30 minutes)
1. **User Registration**
   - Navigate to `/auth/signup`
   - Test with valid email: `testuser@example.com`
   - Test with invalid emails and weak passwords
   - Verify email validation messages

2. **User Login**
   - Navigate to `/auth/login`
   - Test with registered credentials
   - Test with invalid credentials
   - Verify error handling

3. **Session Management**
   - Test auto-logout after inactivity
   - Test "Remember Me" functionality
   - Verify JWT token handling

### Phase 2: Core Features Testing (60 minutes)
1. **Restaurant Search**
   - Navigate to `/restaurants`
   - Test location-based search with "New York, NY"
   - Test cuisine filters (Italian, Chinese, Mexican)
   - Test distance radius (1km, 5km, 10km)
   - Verify results display correctly

2. **Recipe Recommendations**
   - Navigate to `/recipes`
   - Test ingredient-based search with "chicken, rice, vegetables"
   - Test dietary filters (vegetarian, vegan, gluten-free)
   - Test cooking time filters (15min, 30min, 1hour)
   - Verify recipe details and instructions

3. **Grocery Store Finder**
   - Navigate to `/grocery`
   - Test 24/7 store search
   - Test location-based results
   - Verify store hours and contact information

### Phase 3: User Analytics Testing (20 minutes)
1. **Analytics Dashboard**
   - Navigate to `/user-analytics`
   - Perform searches and interactions
   - Verify activity tracking
   - Check recommendation accuracy

2. **Profile Management**
   - Navigate to `/profile`
   - Update user preferences
   - Test dietary restrictions
   - Verify preference persistence

### Phase 4: Admin Testing (15 minutes)
1. **Admin Dashboard**
   - Login as admin user
   - Navigate to `/admin/dashboard`
   - Verify user management features
   - Test analytics overview

## Test Data for Manual Testing

### User Accounts
\`\`\`
Regular User:
Email: testuser@lateplate.com
Password: TestPass123!

Admin User:
Email: admin@lateplate.com
Password: AdminPass123!

Test User 2:
Email: user2@lateplate.com
Password: UserPass123!
\`\`\`

### Test Locations
\`\`\`
Primary: "New York, NY, USA"
Secondary: "Los Angeles, CA, USA"
International: "London, UK"
\`\`\`

### Test Ingredients
\`\`\`
Common: ["chicken", "rice", "vegetables", "pasta"]
Dietary: ["tofu", "quinoa", "almond milk", "gluten-free flour"]
\`\`\`

### Test Search Queries
\`\`\`
Restaurants: "pizza near me", "24 hour diner", "chinese takeout"
Recipes: "quick dinner", "vegetarian pasta", "low carb meals"
Grocery: "24 hour grocery", "organic food store", "pharmacy"
\`\`\`

## Troubleshooting Common Issues

### Application Won't Start
\`\`\`bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check environment variables
cat .env.local
\`\`\`

### Tests Failing
\`\`\`bash
# Clear test cache
npm test -- --clearCache

# Update snapshots (if using snapshot testing)
npm test -- --updateSnapshot

# Run tests in verbose mode
npm test -- --verbose
\`\`\`

### Database Connection Issues
\`\`\`bash
# Check MongoDB status
mongod --version

# Reset test database
mongo lateplate-test --eval "db.dropDatabase()"

# Re-run setup script
npm run setup-test-data
\`\`\`

### Browser Driver Issues
\`\`\`bash
# Update Playwright browsers
npx playwright install

# Update ChromeDriver for Selenium
npm install chromedriver@latest

# Clear Cypress cache
npx cypress cache clear
npx cypress install
\`\`\`

## Test Reporting

### Generate Test Reports
\`\`\`bash
# Jest coverage report
npm test -- --coverage --coverageReporters=html

# Playwright HTML report
npx playwright test --reporter=html

# Cypress dashboard (if configured)
npx cypress run --record --key=your-record-key
\`\`\`

### View Reports
- Jest Coverage: `open coverage/lcov-report/index.html`
- Playwright Report: `npx playwright show-report`
- Cypress Dashboard: Available at cypress.io dashboard

## Continuous Integration

### GitHub Actions Setup
The project includes automated testing in CI/CD pipeline:
- Tests run on every push and pull request
- Multiple browser testing with Playwright
- Coverage reports generated automatically
- Test results posted as PR comments

### Local CI Simulation
\`\`\`bash
# Run all tests as they would run in CI
CI=true npm test
CI=true npx playwright test
CI=true npx cypress run
\`\`\`

## Performance Testing

### Load Testing with Artillery
\`\`\`bash
# Install Artillery
npm install -g artillery

# Run load test
artillery run load-test-config.yml

# Monitor performance
artillery report performance-report.json
\`\`\`

### Lighthouse Performance Testing
\`\`\`bash
# Install Lighthouse CI
npm install -g @lhci/cli

# Run Lighthouse tests
lhci autorun
\`\`\`

This guide provides everything you need to execute comprehensive testing of the LatePlate Finder application, from quick setup to detailed manual testing procedures.
\`\`\`

```json file="" isHidden
