"use client"

import "@testing-library/jest-dom"
import { jest, beforeEach, afterEach } from "@jest/globals"

// Mock Next.js router
jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "/",
      query: {},
      asPath: "/",
      push: jest.fn(),
      pop: jest.fn(),
      reload: jest.fn(),
      back: jest.fn(),
      prefetch: jest.fn().mockResolvedValue(undefined),
      beforePopState: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
        emit: jest.fn(),
      },
    }
  },
}))

jest.mock("next/navigation", () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
    }
  },
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}))

// Mock environment variables
process.env.NEXT_PUBLIC_APP_URL = "http://localhost:3000"
process.env.JWT_SECRET = "test-jwt-secret"
process.env.MONGODB_URI = "mongodb+srv://sanjaywick:Sanjay1010@cluster0.c12pas1.mongodb.net/lateplate-finder"

global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () =>
      Promise.resolve({
        recipes: [
          {
            _id: "6874cf68afabda293f7d7814",
            Srno: 1,
            RecipeName: "Masala Karela Recipe",
            Ingredients: ["6 Karela (Bitter Gourd/ Pavakkai) - deseeded", "Salt - to taste", "1 Onion - thinly sliced"],
            PrepTimeInMins: 15,
            CookTimeInMins: 30,
            TotalTimeInMins: 45,
            Servings: 6,
            Cuisine: "Indian",
            Course: "Side Dish",
            Diet: "Diabetic Friendly",
          },
        ],
        locations: [
          {
            _id: "68be73c60d3583a2b8a5e232",
            userId: "6878953953a0b5a4592e6a70",
            name: "HSR Layout",
            address: "12.9136381, 77.6428420",
            latitude: 12.9136381,
            longitude: 77.642842,
          },
        ],
      }),
  }),
)

// Global test setup
beforeEach(() => {
  // Clear localStorage before each test
  localStorage.clear()

  // Reset all mocks
  jest.clearAllMocks()
})

afterEach(() => {
  jest.clearAllMocks()
})
