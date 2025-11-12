# LatePlate Finder - Comprehensive Manual Testing Suite

## Overview
This document provides comprehensive manual test cases for the LatePlate Finder application, covering all major features including authentication, restaurant search, recipe recommendations, grocery finder, user analytics, admin dashboard, and feedback system.

## Test Environment Setup

### Prerequisites
- Node.js 18+ installed
- MongoDB database running
- Google Places API key configured
- Weather API key configured
- JWT secret configured

### Installation Steps
1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables in `.env.local`:
   \`\`\`
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GOOGLE_PLACES_API_KEY=your_google_api_key
   WEATHER_API_KEY=your_weather_api_key
   \`\`\`
4. Start the development server: `npm run dev`
5. Access the application at `http://localhost:3000`

---

## Test Case Categories

### 1. AUTHENTICATION SYSTEM TESTS

#### TC-AUTH-001: User Registration (Positive)
**Objective**: Verify successful user registration with complete profile setup
**Prerequisites**: Application is running, database is accessible
**Test Data**: 
- Name: "John Doe"
- Email: "john.doe@test.com"
- Password: "password123"
- Phone: "+1234567890"
- Diabetes: "No"
- Dietary Preference: "Non-Vegetarian"
- Allergies: ["Nuts", "Dairy"]
- Favorite Cuisines: ["Italian", "Indian", "Mexican"]

**Steps**:
1. Navigate to `/auth/signup`
2. Fill in basic information (Step 1)
3. Click "Next Step"
4. Fill in profile information (Step 2)
5. Click "Create Account"

**Expected Result**: 
- User account created successfully
- Redirected to login page with success message
- User data stored in MongoDB users collection
- Profile marked as complete

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-AUTH-002: User Registration (Negative - Invalid Email)
**Objective**: Verify registration fails with invalid email format
**Test Data**: Email: "invalid-email"
**Steps**:
1. Navigate to `/auth/signup`
2. Enter invalid email format
3. Fill other required fields
4. Attempt to proceed

**Expected Result**: Email validation error displayed
**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-AUTH-003: User Login (Positive)
**Objective**: Verify successful login with valid credentials
**Prerequisites**: User account exists from TC-AUTH-001
**Test Data**: 
- Email: "john.doe@test.com"
- Password: "password123"

**Steps**:
1. Navigate to `/auth/login`
2. Enter valid email and password
3. Click "Sign In"

**Expected Result**: 
- Login successful
- JWT token generated and stored
- Redirected to dashboard
- User session established

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-AUTH-004: User Login (Negative - Invalid Credentials)
**Objective**: Verify login fails with invalid credentials
**Test Data**: 
- Email: "john.doe@test.com"
- Password: "wrongpassword"

**Steps**:
1. Navigate to `/auth/login`
2. Enter invalid password
3. Click "Sign In"

**Expected Result**: "Invalid credentials" error message displayed
**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-AUTH-005: JWT Token Validation
**Objective**: Verify JWT token validation for protected routes
**Prerequisites**: User logged in
**Steps**:
1. Login successfully
2. Navigate to `/profile`
3. Clear localStorage token
4. Refresh page

**Expected Result**: Redirected to login page or unauthorized error
**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 2. RESTAURANT SEARCH TESTS

#### TC-REST-001: Basic Restaurant Search
**Objective**: Verify restaurant search functionality with location
**Prerequisites**: User logged in, location permission granted
**Test Data**: 
- Location: San Francisco, CA
- Radius: 5 miles

**Steps**:
1. Navigate to `/restaurants`
2. Allow location access or set location manually
3. Click "Find Restaurants"
4. Observe search results

**Expected Result**: 
- List of restaurants displayed
- Each restaurant shows: name, cuisine, rating, distance, hours
- Results sorted by relevance/distance
- Loading state shown during search

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-REST-002: Restaurant Search with Cuisine Filter
**Objective**: Verify cuisine-based filtering works correctly
**Prerequisites**: User logged in
**Test Data**: 
- Location: Current location
- Cuisine Filter: "Italian"

**Steps**:
1. Navigate to `/restaurants`
2. Set location
3. Select "Italian" from cuisine filter
4. Click "Find Restaurants"

**Expected Result**: 
- Only Italian restaurants displayed
- Filter state maintained
- Results relevant to selected cuisine

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-REST-003: Weather-Based Restaurant Recommendations
**Objective**: Verify weather integration affects restaurant suggestions
**Prerequisites**: User logged in, location set
**Steps**:
1. Navigate to `/restaurants`
2. Enable weather recommendations toggle
3. Search for restaurants
4. Check weather banner and recommendations

**Expected Result**: 
- Weather information displayed
- Restaurant recommendations adjusted based on weather
- Weather-recommended restaurants highlighted
- Appropriate cuisine suggestions for weather conditions

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-REST-004: Restaurant Details View
**Objective**: Verify restaurant detail information display
**Prerequisites**: Restaurant search completed
**Steps**:
1. Complete restaurant search
2. Click on a restaurant card
3. View restaurant details

**Expected Result**: 
- Detailed restaurant information displayed
- Contact information, hours, photos
- User can call or get directions
- Reviews and ratings visible

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-REST-005: User Preference Integration
**Objective**: Verify user dietary preferences affect restaurant recommendations
**Prerequisites**: User with specific dietary preferences logged in
**Test Data**: User with "Vegetarian" preference and "Nuts" allergy
**Steps**:
1. Login with user having dietary restrictions
2. Search for restaurants
3. Observe recommendation prioritization

**Expected Result**: 
- Vegetarian-friendly restaurants prioritized
- Restaurants with nut-free options highlighted
- User preferences considered in ranking

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 3. RECIPE RECOMMENDATION TESTS

#### TC-RECIPE-001: Ingredient-Based Recipe Search
**Objective**: Verify recipe search using available ingredients
**Prerequisites**: User logged in
**Test Data**: 
- Ingredients: "chicken, tomatoes, onions"
- Cook Time: 30 minutes

**Steps**:
1. Navigate to `/recipes`
2. Enter ingredients in search box
3. Set cook time filter
4. Click "Find Recipes"

**Expected Result**: 
- Recipes containing specified ingredients displayed
- Match percentage shown for each recipe
- Ingredients highlighted in recipe details
- Results sorted by match percentage

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-RECIPE-002: Dietary Restriction Filtering
**Objective**: Verify recipes respect user dietary restrictions
**Prerequisites**: User with dietary restrictions logged in
**Test Data**: User with "Vegan" preference
**Steps**:
1. Login with vegan user
2. Search for recipes
3. Verify recipe suggestions

**Expected Result**: 
- Only vegan recipes displayed
- Non-vegan recipes filtered out
- Dietary preference badge shown on recipes

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-RECIPE-003: Recipe Recommendation Algorithm
**Objective**: Verify ML-powered recipe recommendations work correctly
**Prerequisites**: User with interaction history
**Steps**:
1. Login with user who has liked/disliked recipes
2. Navigate to recommendations section
3. View personalized suggestions

**Expected Result**: 
- Personalized recommendations based on user history
- Similar recipes to previously liked ones
- Collaborative filtering applied
- Content-based filtering applied

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-RECIPE-004: Recipe Image Processing
**Objective**: Verify recipe image extraction and display
**Prerequisites**: Recipe with image data
**Steps**:
1. Search for recipes
2. Select recipe with image
3. View recipe details

**Expected Result**: 
- Recipe image displayed correctly
- Image loads without errors
- Fallback image shown if no image available

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-RECIPE-005: Recipe Interaction Tracking
**Objective**: Verify user interactions with recipes are tracked
**Prerequisites**: User logged in
**Steps**:
1. Search and view recipes
2. Like/dislike recipes
3. Check user analytics

**Expected Result**: 
- Recipe views tracked in user activities
- Likes/dislikes recorded
- Analytics updated with recipe interactions

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 4. GROCERY STORE FINDER TESTS

#### TC-GROCERY-001: 24/7 Grocery Store Search
**Objective**: Verify grocery store finder locates open stores
**Prerequisites**: User logged in, location set
**Steps**:
1. Navigate to `/grocery`
2. Set current location
3. Search for grocery stores
4. Filter for 24/7 stores

**Expected Result**: 
- List of grocery stores displayed
- Store hours clearly shown
- 24/7 stores highlighted
- Distance and directions available

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-GROCERY-002: Store Type Filtering
**Objective**: Verify different store type filters work
**Test Data**: Store types: "Grocery", "Convenience", "Pharmacy"
**Steps**:
1. Navigate to `/grocery`
2. Apply different store type filters
3. Observe filtered results

**Expected Result**: 
- Results filtered by selected store type
- Appropriate stores shown for each category
- Filter state maintained

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-GROCERY-003: Google Places Integration
**Objective**: Verify Google Places API integration works correctly
**Prerequisites**: Google Places API key configured
**Steps**:
1. Search for grocery stores
2. Verify real-time data accuracy
3. Check store details

**Expected Result**: 
- Real-time store information
- Accurate hours and contact details
- Store photos and reviews from Google

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 5. USER ANALYTICS TESTS

#### TC-ANALYTICS-001: Personal Analytics Dashboard
**Objective**: Verify user can view their personal analytics
**Prerequisites**: User with activity history logged in
**Steps**:
1. Login with active user
2. Navigate to `/user-analytics`
3. View analytics dashboard

**Expected Result**: 
- Personal statistics displayed
- Activity charts and graphs
- Search patterns visualization
- Achievement badges shown

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-ANALYTICS-002: Activity Tracking
**Objective**: Verify user activities are properly tracked
**Prerequisites**: User logged in
**Steps**:
1. Perform various actions (search restaurants, view recipes)
2. Navigate to user analytics
3. Verify activities are recorded

**Expected Result**: 
- All user actions tracked
- Timestamps accurate
- Activity details comprehensive
- Analytics updated in real-time

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-ANALYTICS-003: Search Pattern Analysis
**Objective**: Verify search pattern analytics work correctly
**Prerequisites**: User with search history
**Steps**:
1. Login with user having search history
2. View analytics dashboard
3. Check search pattern insights

**Expected Result**: 
- Search frequency charts
- Popular search terms
- Time-based search patterns
- Preference insights

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 6. ADMIN DASHBOARD TESTS

#### TC-ADMIN-001: Admin Access Control
**Objective**: Verify only admin users can access admin dashboard
**Prerequisites**: Admin user account exists
**Test Data**: 
- Admin user: "admin@test.com"
- Regular user: "user@test.com"

**Steps**:
1. Login with regular user
2. Try to access `/admin/dashboard`
3. Login with admin user
4. Access admin dashboard

**Expected Result**: 
- Regular user denied access
- Admin user can access dashboard
- Proper authorization checks

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-ADMIN-002: System Analytics Overview
**Objective**: Verify admin can view comprehensive system analytics
**Prerequisites**: Admin logged in, system has data
**Steps**:
1. Login as admin
2. Navigate to admin dashboard
3. View system analytics

**Expected Result**: 
- Total users, recipes, restaurants displayed
- User behavior analytics
- System performance metrics
- Real-time data updates

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-ADMIN-003: ML Analytics Integration
**Objective**: Verify ML analytics results are displayed correctly
**Prerequisites**: ML analysis has been run
**Steps**:
1. Access admin dashboard
2. View ML analytics section
3. Check clustering and recommendation results

**Expected Result**: 
- ML analysis results displayed
- Restaurant clustering visualizations
- Recipe recommendation performance
- Algorithm performance metrics

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-ADMIN-004: User Management
**Objective**: Verify admin can manage user accounts
**Prerequisites**: Admin logged in
**Steps**:
1. Access admin dashboard
2. View user management section
3. Perform user management actions

**Expected Result**: 
- User list displayed
- User details accessible
- User activity monitoring
- Account management capabilities

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 7. PROFILE MANAGEMENT TESTS

#### TC-PROFILE-001: Profile Information Display
**Objective**: Verify user profile information is displayed correctly
**Prerequisites**: User with complete profile logged in
**Steps**:
1. Login with user
2. Navigate to `/profile`
3. View profile information

**Expected Result**: 
- All profile fields displayed correctly
- Dietary preferences shown
- Allergies and cuisines listed
- Contact information visible

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-PROFILE-002: Profile Information Update
**Objective**: Verify user can update profile information
**Prerequisites**: User logged in
**Test Data**: Updated phone number, new dietary preference
**Steps**:
1. Navigate to profile page
2. Click edit profile
3. Update information
4. Save changes

**Expected Result**: 
- Profile update form displayed
- Changes saved successfully
- Updated information reflected immediately
- Database updated correctly

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-PROFILE-003: Activity History Display
**Objective**: Verify user activity history is shown in profile
**Prerequisites**: User with activity history
**Steps**:
1. Navigate to profile page
2. View activity history section
3. Check activity details

**Expected Result**: 
- Recent activities displayed
- Activity timestamps accurate
- Activity details comprehensive
- Pagination for long history

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-PROFILE-004: Feedback History
**Objective**: Verify user can view their feedback history
**Prerequisites**: User who has submitted feedback
**Steps**:
1. Navigate to profile page
2. View feedback history section
3. Check feedback details

**Expected Result**: 
- All submitted feedback displayed
- Feedback ratings and comments shown
- Timestamps accurate
- Feedback categories visible

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 8. FEEDBACK SYSTEM TESTS

#### TC-FEEDBACK-001: Feedback Modal Trigger
**Objective**: Verify feedback modal appears at appropriate times
**Prerequisites**: User logged in, has used modules
**Steps**:
1. Login and use restaurant/recipe/grocery modules
2. Wait for feedback modal trigger
3. Observe modal appearance

**Expected Result**: 
- Feedback modal appears after module usage
- Modal triggered based on user activity
- Not shown too frequently
- Can be dismissed

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-FEEDBACK-002: Feedback Submission (Positive)
**Objective**: Verify successful feedback submission
**Prerequisites**: Feedback modal open
**Test Data**: 
- Rating: 5 stars
- Aspect: "Restaurant Search"
- Feedback: "Great experience finding restaurants!"

**Steps**:
1. Open feedback modal
2. Select rating
3. Choose aspect
4. Enter feedback text
5. Submit feedback

**Expected Result**: 
- Feedback submitted successfully
- Success message displayed
- Modal closes
- Feedback stored in database

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-FEEDBACK-003: Feedback Validation
**Objective**: Verify feedback form validation works
**Steps**:
1. Open feedback modal
2. Try to submit without rating
3. Try to submit without aspect selection

**Expected Result**: 
- Validation errors displayed
- Form submission prevented
- Required fields highlighted

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-FEEDBACK-004: Sentiment Analysis
**Objective**: Verify feedback sentiment is analyzed correctly
**Prerequisites**: Feedback submitted with positive/negative text
**Steps**:
1. Submit feedback with positive language
2. Submit feedback with negative language
3. Check admin analytics

**Expected Result**: 
- Sentiment correctly classified
- Sentiment data available in analytics
- Positive/negative/neutral categorization

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 9. LOCATION SERVICES TESTS

#### TC-LOCATION-001: GPS Location Detection
**Objective**: Verify GPS location detection works correctly
**Prerequisites**: Browser supports geolocation
**Steps**:
1. Navigate to homepage
2. Allow location access when prompted
3. Verify location is detected

**Expected Result**: 
- Location permission requested
- Current location detected accurately
- Location displayed in location selector
- Coordinates stored correctly

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-LOCATION-002: Manual Location Entry
**Objective**: Verify users can manually enter location
**Test Data**: Address: "123 Main St, San Francisco, CA"
**Steps**:
1. Open location selector
2. Enter address manually
3. Select from suggestions
4. Confirm location

**Expected Result**: 
- Address suggestions displayed
- Location geocoded correctly
- Map updated with new location
- Location saved for session

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-LOCATION-003: Location Persistence
**Objective**: Verify location is remembered across sessions
**Prerequisites**: Location has been set
**Steps**:
1. Set location
2. Close browser
3. Reopen application
4. Check if location is remembered

**Expected Result**: 
- Location persisted in localStorage
- Location restored on app reload
- No need to re-enter location

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 10. WEATHER INTEGRATION TESTS

#### TC-WEATHER-001: Weather Data Retrieval
**Objective**: Verify weather data is fetched correctly
**Prerequisites**: Location set, weather API configured
**Steps**:
1. Set location
2. Navigate to homepage
3. Check weather banner
4. View weather recommendations

**Expected Result**: 
- Current weather displayed
- Weather data accurate
- Weather-based recommendations shown
- Weather affects restaurant suggestions

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-WEATHER-002: Weather-Based Recommendations
**Objective**: Verify weather affects food recommendations
**Prerequisites**: Different weather conditions
**Steps**:
1. Test with hot weather
2. Test with cold weather
3. Test with rainy weather
4. Observe recommendation changes

**Expected Result**: 
- Hot weather: Cold foods, ice cream, salads recommended
- Cold weather: Hot foods, soups, warm drinks recommended
- Rainy weather: Comfort foods, delivery options prioritized

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 11. PERFORMANCE TESTS

#### TC-PERF-001: Page Load Performance
**Objective**: Verify pages load within acceptable time limits
**Steps**:
1. Navigate to different pages
2. Measure load times
3. Check for performance bottlenecks

**Expected Result**: 
- Homepage loads within 3 seconds
- Search results appear within 5 seconds
- No blocking JavaScript
- Images load progressively

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-PERF-002: Search Performance
**Objective**: Verify search operations complete quickly
**Steps**:
1. Perform restaurant search
2. Perform recipe search
3. Perform grocery search
4. Measure response times

**Expected Result**: 
- Search results within 3 seconds
- Loading states shown
- Progressive result loading
- No timeout errors

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

### 12. MOBILE RESPONSIVENESS TESTS

#### TC-MOBILE-001: Mobile Layout
**Objective**: Verify application works correctly on mobile devices
**Steps**:
1. Open application on mobile device or use browser dev tools
2. Test different screen sizes
3. Verify touch interactions

**Expected Result**: 
- Layout adapts to screen size
- Touch targets are appropriately sized
- Navigation works on mobile
- Text is readable without zooming

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

#### TC-MOBILE-002: Mobile-Specific Features
**Objective**: Verify mobile-specific features work correctly
**Steps**:
1. Test location services on mobile
2. Test touch gestures
3. Test mobile keyboard interactions

**Expected Result**: 
- GPS location works on mobile
- Touch gestures responsive
- Mobile keyboard doesn't break layout
- Phone number links work

**Actual Result**: [To be filled during testing]
**Status**: [Pass/Fail]

---

## Testing Tools Integration

### Jest Unit Testing Setup

#### Installation
\`\`\`bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
\`\`\`

#### Configuration (jest.config.js)
\`\`\`javascript
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapping: {
    '^@/components/(.*)$': '<rootDir>/components/$1',
    '^@/pages/(.*)$': '<rootDir>/pages/$1',
  },
  testEnvironment: 'jest-environment-jsdom',
}

module.exports = createJestConfig(customJestConfig)
\`\`\`

#### Running Tests
\`\`\`bash
npm test                    # Run all tests
npm test -- --watch        # Run tests in watch mode
npm test -- --coverage     # Run tests with coverage
\`\`\`

### Cypress E2E Testing Setup

#### Installation
\`\`\`bash
npm install cypress --save-dev
\`\`\`

#### Configuration (cypress.config.js)
\`\`\`javascript
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
})
\`\`\`

#### Running Tests
\`\`\`bash
npx cypress open            # Open Cypress UI
npx cypress run             # Run tests headlessly
npx cypress run --spec "cypress/e2e/auth.cy.js"  # Run specific test
\`\`\`

### Playwright Cross-Browser Testing Setup

#### Installation
\`\`\`bash
npm install -D @playwright/test
npx playwright install      # Install browsers
\`\`\`

#### Configuration (playwright.config.ts)
\`\`\`typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
\`\`\`

#### Running Tests
\`\`\`bash
npx playwright test                    # Run all tests
npx playwright test --ui              # Run with UI mode
npx playwright test --project=chromium # Run on specific browser
npx playwright show-report            # Show test report
\`\`\`

### Selenium WebDriver Setup

#### Installation
\`\`\`bash
npm install selenium-webdriver
# Download appropriate WebDriver (ChromeDriver, GeckoDriver, etc.)
\`\`\`

#### Basic Test Structure
\`\`\`javascript
const { Builder, By, Key, until } = require('selenium-webdriver');

async function runTest() {
  let driver = await new Builder().forBrowser('chrome').build();
  try {
    await driver.get('http://localhost:3000');
    // Test steps here
  } finally {
    await driver.quit();
  }
}
\`\`\`

#### Running Tests
\`\`\`bash
node selenium-tests/auth-test.js      # Run specific test
npm run selenium-tests                # Run all selenium tests
\`\`\`

---

## Test Execution Guidelines

### Pre-Test Setup
1. Ensure all environment variables are configured
2. Start MongoDB database
3. Start the Next.js development server
4. Clear browser cache and localStorage
5. Prepare test data in database if needed

### Test Execution Order
1. **Authentication Tests** - Establish user accounts
2. **Profile Management Tests** - Set up user profiles
3. **Core Feature Tests** - Restaurant, Recipe, Grocery
4. **Analytics Tests** - Verify tracking works
5. **Admin Tests** - Test administrative functions
6. **Integration Tests** - Test feature interactions
7. **Performance Tests** - Verify system performance
8. **Mobile Tests** - Test responsive design

### Test Data Management
- Use consistent test data across test cases
- Clean up test data after test execution
- Maintain separate test database if possible
- Document test data requirements for each test case

### Defect Reporting
When a test fails, document:
- Test case ID and description
- Steps to reproduce
- Expected vs actual results
- Screenshots/videos if applicable
- Browser/device information
- Severity and priority
- Environment details

### Test Coverage Goals
- **Authentication**: 100% of auth flows
- **Core Features**: 90% of user journeys
- **API Endpoints**: 85% of endpoints tested
- **UI Components**: 80% of components tested
- **Error Scenarios**: 70% of error paths tested

---

## Automated Testing Integration

### Continuous Integration Setup
\`\`\`yaml
# .github/workflows/test.yml
name: Test Suite
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test:unit
      - run: npm run test:e2e
      - run: npm run test:playwright
\`\`\`

### Test Reporting
- Generate HTML reports for all test suites
- Integrate with CI/CD pipeline
- Set up notifications for test failures
- Track test metrics over time

This comprehensive manual testing suite ensures thorough validation of all LatePlate Finder features with proper tool integration and execution procedures.
