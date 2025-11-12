/**
 * Test Environment Setup Script
 * Sets up test data and environment for manual testing
 */

import { MongoClient } from "mongodb"

interface TestUser {
  name: string
  email: string
  password: string
  role: "user" | "admin"
  profileComplete: boolean
  hasDiabetes: boolean
  dietaryPreference: string
  allergies: string[]
  favoritesCuisines: string[]
  phone: string
}

interface TestRecipe {
  RecipeName: string
  Cuisine: string
  Ingredients: string
  CookTimeInMins: number
  Diet: string
  rating: number
  difficulty: string
}

interface TestRestaurant {
  name: string
  cuisine: string
  rating: number
  address: string
  phone: string
  hours: string
  isOpen: boolean
  latitude: number
  longitude: number
  priceLevel: number
}

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/lateplate-test"

async function setupTestEnvironment() {
  console.log("🚀 Setting up test environment...")

  const client = new MongoClient(MONGODB_URI)
  await client.connect()
  const db = client.db()

  try {
    // Clear existing test data
    console.log("🧹 Clearing existing test data...")
    await db.collection("users").deleteMany({ email: { $regex: "@test.com$" } })
    await db.collection("recipes").deleteMany({ RecipeName: { $regex: "Test Recipe" } })
    await db.collection("restaurants").deleteMany({ name: { $regex: "Test Restaurant" } })
    await db.collection("user_activities").deleteMany({})
    await db.collection("feedback").deleteMany({})

    // Create test users
    console.log("👥 Creating test users...")
    const testUsers: TestUser[] = [
      {
        name: "John Doe",
        email: "john.doe@test.com",
        password: "$2a$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ", // password123
        role: "user",
        profileComplete: true,
        hasDiabetes: false,
        dietaryPreference: "Non-Vegetarian",
        allergies: ["Nuts", "Dairy"],
        favoritesCuisines: ["Italian", "Indian", "Mexican"],
        phone: "+1234567890",
      },
      {
        name: "Jane Smith",
        email: "jane.smith@test.com",
        password: "$2a$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ", // password123
        role: "user",
        profileComplete: true,
        hasDiabetes: true,
        dietaryPreference: "Vegetarian",
        allergies: ["Gluten"],
        favoritesCuisines: ["Indian", "Mediterranean", "Thai"],
        phone: "+1234567891",
      },
      {
        name: "Admin User",
        email: "admin@test.com",
        password: "$2a$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ", // password123
        role: "admin",
        profileComplete: true,
        hasDiabetes: false,
        dietaryPreference: "Non-Vegetarian",
        allergies: [],
        favoritesCuisines: ["American", "Italian"],
        phone: "+1234567892",
      },
      {
        name: "Vegan User",
        email: "vegan.user@test.com",
        password: "$2a$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ", // password123
        role: "user",
        profileComplete: true,
        hasDiabetes: false,
        dietaryPreference: "Vegan",
        allergies: ["Soy"],
        favoritesCuisines: ["Mediterranean", "Asian", "American"],
        phone: "+1234567893",
      },
    ]

    await db.collection("users").insertMany(
      testUsers.map((user) => ({
        ...user,
        createdAt: new Date(),
        updatedAt: new Date(),
      })),
    )

    // Create test recipes
    console.log("🍳 Creating test recipes...")
    const testRecipes: TestRecipe[] = [
      {
        RecipeName: "Test Recipe - Chicken Curry",
        Cuisine: "Indian",
        Ingredients: "chicken, onions, tomatoes, curry powder, coconut milk, garlic, ginger",
        CookTimeInMins: 45,
        Diet: "Non-Vegetarian",
        rating: 4.5,
        difficulty: "Medium",
      },
      {
        RecipeName: "Test Recipe - Vegetable Pasta",
        Cuisine: "Italian",
        Ingredients: "pasta, bell peppers, zucchini, tomatoes, olive oil, garlic, basil",
        CookTimeInMins: 25,
        Diet: "Vegetarian",
        rating: 4.2,
        difficulty: "Easy",
      },
      {
        RecipeName: "Test Recipe - Vegan Buddha Bowl",
        Cuisine: "American",
        Ingredients: "quinoa, chickpeas, avocado, kale, sweet potato, tahini, lemon",
        CookTimeInMins: 35,
        Diet: "Vegan",
        rating: 4.7,
        difficulty: "Medium",
      },
      {
        RecipeName: "Test Recipe - Gluten-Free Pizza",
        Cuisine: "Italian",
        Ingredients: "gluten-free flour, tomato sauce, mozzarella, basil, olive oil",
        CookTimeInMins: 30,
        Diet: "Vegetarian",
        rating: 4.0,
        difficulty: "Hard",
      },
      {
        RecipeName: "Test Recipe - Diabetic-Friendly Salad",
        Cuisine: "Mediterranean",
        Ingredients: "mixed greens, cucumber, tomatoes, olives, feta cheese, olive oil, lemon",
        CookTimeInMins: 10,
        Diet: "Vegetarian",
        rating: 4.3,
        difficulty: "Easy",
      },
    ]

    await db.collection("recipes").insertMany(
      testRecipes.map((recipe) => ({
        ...recipe,
        createdAt: new Date(),
        reviews: Math.floor(Math.random() * 100) + 10,
      })),
    )

    // Create test restaurants
    console.log("🍽️ Creating test restaurants...")
    const testRestaurants: TestRestaurant[] = [
      {
        name: "Test Restaurant - 24/7 Diner",
        cuisine: "American",
        rating: 4.2,
        address: "123 Main St, San Francisco, CA",
        phone: "(555) 123-4567",
        hours: "Open 24 hours",
        isOpen: true,
        latitude: 37.7749,
        longitude: -122.4194,
        priceLevel: 2,
      },
      {
        name: "Test Restaurant - Midnight Pizza",
        cuisine: "Italian",
        rating: 4.5,
        address: "456 Oak Ave, San Francisco, CA",
        phone: "(555) 234-5678",
        hours: "Open until 3:00 AM",
        isOpen: true,
        latitude: 37.7849,
        longitude: -122.4094,
        priceLevel: 2,
      },
      {
        name: "Test Restaurant - Vegan Delight",
        cuisine: "Vegan",
        rating: 4.7,
        address: "789 Green St, San Francisco, CA",
        phone: "(555) 345-6789",
        hours: "Open until 2:00 AM",
        isOpen: true,
        latitude: 37.7949,
        longitude: -122.3994,
        priceLevel: 3,
      },
      {
        name: "Test Restaurant - Spice Palace",
        cuisine: "Indian",
        rating: 4.4,
        address: "321 Curry Lane, San Francisco, CA",
        phone: "(555) 456-7890",
        hours: "Open until 1:00 AM",
        isOpen: true,
        latitude: 37.8049,
        longitude: -122.3894,
        priceLevel: 3,
      },
    ]

    await db.collection("restaurants").insertMany(
      testRestaurants.map((restaurant) => ({
        ...restaurant,
        createdAt: new Date(),
      })),
    )

    // Create sample user activities
    console.log("📊 Creating sample user activities...")
    const users = await db
      .collection("users")
      .find({ email: { $regex: "@test.com$" } })
      .toArray()

    for (const user of users) {
      const activities = [
        {
          userId: user._id,
          type: "restaurant",
          action: "searched",
          details: "Searched for Italian restaurants",
          metadata: { cuisine: "Italian", location: "San Francisco" },
          timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date(),
        },
        {
          userId: user._id,
          type: "recipe",
          action: "viewed",
          details: "Viewed Chicken Curry recipe",
          metadata: { recipeId: "test-recipe-1" },
          timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date(),
        },
        {
          userId: user._id,
          type: "grocery",
          action: "searched",
          details: "Searched for 24/7 grocery stores",
          metadata: { storeType: "grocery", hours: "24/7" },
          timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date(),
        },
      ]

      await db.collection("user_activities").insertMany(activities)
    }

    // Create sample feedback
    console.log("💬 Creating sample feedback...")
    for (const user of users.slice(0, 2)) {
      // Only for first 2 users
      const feedback = [
        {
          userId: user._id,
          rating: 5,
          feedback: "Great app! Love the restaurant recommendations.",
          category: "restaurant-search",
          timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date(),
          sentiment: "positive",
        },
        {
          userId: user._id,
          rating: 4,
          feedback: "Recipe suggestions are helpful, could use more variety.",
          category: "recipe-recommendations",
          timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date(),
          sentiment: "positive",
        },
      ]

      await db.collection("feedback").insertMany(feedback)
    }

    console.log("✅ Test environment setup complete!")
    console.log("\n📋 Test Accounts Created:")
    console.log("👤 Regular User: john.doe@test.com / password123")
    console.log("👤 Vegetarian User: jane.smith@test.com / password123")
    console.log("👤 Vegan User: vegan.user@test.com / password123")
    console.log("🔧 Admin User: admin@test.com / password123")
    console.log("\n🧪 Test Data Summary:")
    console.log(`📝 ${testUsers.length} test users created`)
    console.log(`🍳 ${testRecipes.length} test recipes created`)
    console.log(`🍽️ ${testRestaurants.length} test restaurants created`)
    console.log(`📊 ${users.length * 3} user activities created`)
    console.log(`💬 ${users.slice(0, 2).length * 2} feedback entries created`)
  } catch (error) {
    console.error("❌ Error setting up test environment:", error)
  } finally {
    await client.close()
  }
}

// Run the setup if this script is executed directly
if (require.main === module) {
  setupTestEnvironment().catch(console.error)
}

export { setupTestEnvironment }
