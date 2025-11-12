import { POST } from "@/app/api/auth/login/route"
import { jest } from "@jest/globals"
import React from "react"

// Mock MongoDB connection
jest.mock("@/lib/mongodb", () => ({
  connectDB: jest.fn(),
  db: {
    collection: jest.fn(() => ({
      findOne: jest.fn(),
    })),
  },
}))

// Mock bcrypt
jest.mock("bcryptjs", () => ({
  compare: jest.fn(),
}))

// Mock jwt
jest.mock("jsonwebtoken", () => ({
  sign: jest.fn(),
}))

describe("Auth API", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("should login with valid credentials", async () => {
    const { connectDB, db } = require("@/lib/mongodb")
    const bcrypt = require("bcryptjs")
    const jwt = require("jsonwebtoken")

    const mockUser = {
      _id: "6878953953a0b5a4592e6a70",
      name: "Test User",
      email: "Hello@gmail.com",
      password: "hashedPassword",
      role: "user",
    }

    connectDB.mockResolvedValue(undefined)
    db.collection().findOne.mockResolvedValue(mockUser)
    bcrypt.compare.mockResolvedValue(true)
    jwt.sign.mockReturnValue("mock-jwt-token")

    const request = new Request("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "Hello@gmail.com",
        password: "Password@123",
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.user.email).toBe("Hello@gmail.com")
    expect(data.token).toBe("mock-jwt-token")
    expect(data.user.password).toBeUndefined()
  })

  it("should reject invalid credentials", async () => {
    const { connectDB, db } = require("@/lib/mongodb")
    const bcrypt = require("bcryptjs")

    connectDB.mockResolvedValue(undefined)
    db.collection().findOne.mockResolvedValue(null)

    const request = new Request("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "invalid@test.com",
        password: "wrongpassword",
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(401)
    expect(data.message).toBe("Invalid credentials")
  })

  it("should reject incorrect password", async () => {
    const { connectDB, db } = require("@/lib/mongodb")
    const bcrypt = require("bcryptjs")

    const mockUser = {
      _id: "6878953953a0b5a4592e6a70",
      name: "Test User",
      email: "Hello@gmail.com",
      password: "hashedPassword",
      role: "user",
    }

    connectDB.mockResolvedValue(undefined)
    db.collection().findOne.mockResolvedValue(mockUser)
    bcrypt.compare.mockResolvedValue(false)

    const request = new Request("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "Hello@gmail.com",
        password: "wrongpassword",
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(401)
    expect(data.message).toBe("Invalid credentials")
  })

  it("should handle database connection error", async () => {
    const { connectDB } = require("@/lib/mongodb")

    connectDB.mockRejectedValue(new Error("Database connection failed"))

    const request = new Request("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "Hello@gmail.com",
        password: "Password@123",
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data.message).toBe("Internal server error")
  })

  it("should validate required fields", async () => {
    const request = new Request("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "Hello@gmail.com",
        // missing password
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.message).toBe("Email and password are required")
  })
})
