import { MongoClient } from "mongodb"

interface TestUser {
  email: string
  password: string
  name: string
  preferences: {
    dietary: string[]
    cuisines: string[]
    location: string
  }
}

interface TestRestaurant {
  name: string
  cuisine: string
  address: string
  rating: number
  isOpen: boolean
  hours: string
  location: {
    lat: number
    lng: number
  }
}

interface TestRecipe {
  title: string
  ingredients: string[]
  instructions: string[]
  cookingTime: number
  difficulty: string
  dietary: string[]
  rating: number
}

const testUsers: TestUser[] = [
  {
    email: "testuser@lateplate.com",
    password: "TestPass123!",
    name: "Test User",
    preferences: {
      dietary: ["vegetarian"],
      cuisines: ["italian", "mexican"],
      location: "New York, NY",
    },
  },
  {
    email: "admin@lateplate.com",
    password: "AdminPass123!",
    name: "Admin User",
    preferences: {
      dietary: [],
      cuisines: ["all"],
      location: "New York, NY",
    },
  },
]

const testRestaurants: TestRestaurant[] = [
  {
    name: "Tony's Pizza Palace",
    cuisine: "Italian",
    address: "123 Main St, New York, NY",
    rating: 4.5,
    isOpen: true,
    hours: "24/7",
    location: { lat: 40.7128, lng: -74.006 },
  },
  {
    name: "Late Night Diner",
    cuisine: "American",
    address: "456 Broadway, New York, NY",
    rating: 4.2,
    isOpen: true,
    hours: "24/7",
    location: { lat: 40.7589, lng: -73.9851 },
  },
  {
    name: "Taco Express",
    cuisine: "Mexican",
    address: "789 5th Ave, New York, NY",
    rating: 4.7,
    isOpen: false,
    hours: "11:00 AM - 11:00 PM",
    location: { lat: 40.7614, lng: -73.9776 },
  },
]

const testRecipes: TestRecipe[] = [
  {
    title: "Quick Chicken Rice Bowl",
    ingredients: ["chicken breast", "jasmine rice", "mixed vegetables", "soy sauce"],
    instructions: [
      "Cook rice according to package instructions",
      "Season and cook chicken breast",
      "Steam vegetables",
      "Combine all ingredients and serve",
    ],
    cookingTime: 25,
    difficulty: "Easy",
    dietary: ["gluten-free"],
    rating: 4.6,
  },
  {
    title: "Vegetarian Pasta Primavera",
    ingredients: ["pasta", "bell peppers", "zucchini", "cherry tomatoes", "olive oil"],
    instructions: [
      "Cook pasta according to package directions",
      "Sauté vegetables in olive oil",
      "Toss pasta with vegetables",
      "Season and serve hot",
    ],
    cookingTime: 20,
    difficulty: "Easy",
    dietary: ["vegetarian"],
    rating: 4.4,
  },
]

export async function generateTestData() {
  const client = new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017/lateplate-test")

  try {
    await client.connect()
    const db = client.db()

    // Clear existing test data
    await db.collection("users").deleteMany({ email: { $regex: "@lateplate.com$" } })
    await db.collection("restaurants").deleteMany({})
    await db.collection("recipes").deleteMany({})

    // Insert test users
    await db.collection("users").insertMany(testUsers)
    console.log("✅ Test users created")

    // Insert test restaurants
    await db.collection("restaurants").insertMany(testRestaurants)
    console.log("✅ Test restaurants created")

    // Insert test recipes
    await db.collection("recipes").insertMany(testRecipes)
    console.log("✅ Test recipes created")

    console.log("🎉 Test data generation completed successfully!")
  } catch (error) {
    console.error("❌ Error generating test data:", error)
    throw error
  } finally {
    await client.close()
  }
}

if (require.main === module) {
  generateTestData().catch(console.error)
}
