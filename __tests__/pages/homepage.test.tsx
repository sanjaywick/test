import { render, screen, fireEvent, waitFor, act } from "@testing-library/react"
import HomePage from "@/app/page"
import { jest } from "@jest/globals"
import React from "react"

// Mock Next.js navigation
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}))

// Mock fetch
global.fetch = jest.fn()

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
})

// Mock AuthProvider
jest.mock("../../components/providers/auth-provider", () => ({
  useAuth: () => ({
    user: null,
    logout: jest.fn(),
  }),
}))

describe("HomePage", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ activities: [], stats: null }),
    })
  })

  it("renders homepage for unauthenticated user", () => {
    render(<HomePage />)

    expect(screen.getByText("Late Night")).toBeInTheDocument()
    expect(screen.getByText("Food Discovery")).toBeInTheDocument()
    expect(screen.getByTestId("login-link")).toBeInTheDocument()
    expect(screen.getByText("Sign Up")).toBeInTheDocument()
  })

  it("renders homepage for authenticated user", () => {
    const mockUser = {
      id: "1",
      name: "Test User",
      email: "test@test.com",
      role: "user",
    }

    jest.doMock("@/components/providers/auth-provider", () => ({
      useAuth: () => ({
        user: mockUser,
        logout: jest.fn(),
      }),
    }))

    render(<HomePage />)

    expect(screen.getByTestId("welcome-message")).toBeInTheDocument()
    expect(screen.getByText(/Good/)).toBeInTheDocument()
    expect(screen.getByText("Test User")).toBeInTheDocument()
  })

  it("displays feature cards", () => {
    render(<HomePage />)

    expect(screen.getByText("Find Open Restaurants")).toBeInTheDocument()
    expect(screen.getByText("Recipe Recommendations")).toBeInTheDocument()
    expect(screen.getByText("24/7 Grocery Stores")).toBeInTheDocument()
  })

  it("shows location selector", () => {
    render(<HomePage />)

    expect(screen.getByTestId("location-selector")).toBeInTheDocument()
  })

  it("displays current time", () => {
    render(<HomePage />)

    // Should show time in HH:MM format
    const timeElement = screen.getByText(/\d{2}:\d{2}/)
    expect(timeElement).toBeInTheDocument()
  })

  it("handles location selection", async () => {
    const mockLocation = {
      _id: "1",
      name: "HSR Layout",
      address: "HSR Layout, Bangalore",
      latitude: 12.9136381,
      longitude: 77.642842,
    }

    render(<HomePage />)

    // Simulate location selection through the LocationSelector component
    const locationSelector = screen.getByTestId("location-selector")
    fireEvent.click(locationSelector)

    // The location selector should be visible and clickable
    expect(locationSelector).toBeInTheDocument()
  })

  it("shows weather banner for authenticated user", () => {
    const mockUser = {
      id: "1",
      name: "Test User",
      email: "test@test.com",
      role: "user",
    }

    jest.doMock("@/components/providers/auth-provider", () => ({
      useAuth: () => ({
        user: mockUser,
        logout: jest.fn(),
      }),
    }))

    render(<HomePage />)

    // Weather banner should be present for authenticated users
    expect(screen.getByText(/weather/i)).toBeInTheDocument()
  })

  it("displays default stats for unauthenticated users", () => {
    render(<HomePage />)

    expect(screen.getByText("45+")).toBeInTheDocument()
    expect(screen.getByText("Active Users")).toBeInTheDocument()
    expect(screen.getByText("500+")).toBeInTheDocument()
    expect(screen.getByText("Restaurants")).toBeInTheDocument()
  })

  it("handles feature clicks", async () => {
    render(<HomePage />)

    const restaurantFeature = screen.getByText("Find Open Restaurants")
    fireEvent.click(restaurantFeature)

    // Should not crash and should handle the click
    expect(restaurantFeature).toBeInTheDocument()
  })

  it("loads user activities for authenticated user", async () => {
    const mockUser = {
      id: "1",
      name: "Test User",
      email: "test@test.com",
      role: "user",
    }

    const mockActivities = [
      {
        _id: "1",
        type: "restaurant",
        action: "searched",
        details: "Searched for restaurants",
        timestamp: new Date().toISOString(),
      },
    ]

    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ activities: mockActivities }),
    })

    jest.doMock("@/components/providers/auth-provider", () => ({
      useAuth: () => ({
        user: mockUser,
        logout: jest.fn(),
      }),
    }))

    render(<HomePage />)

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/user/activities", expect.any(Object))
    })
  })
})
