import { render, screen, fireEvent, waitFor, act } from "@testing-library/react"
import "@testing-library/jest-dom"
import RecipesPage from "@/app/recipes/page"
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

describe("RecipesPage", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ recipes: [], associations: [] }),
    })
  })

  it("renders recipe page with main elements", () => {
    render(<RecipesPage />)

    expect(screen.getByText("Recipe Recommendations")).toBeInTheDocument()
    expect(screen.getByText("Find delicious recipes based on ingredients you have")).toBeInTheDocument()
    expect(screen.getByTestId("add-ingredient-button")).toBeInTheDocument()
    expect(screen.getByTestId("find-recipes-button")).toBeInTheDocument()
  })

  it("adds ingredient when form is submitted", async () => {
    render(<RecipesPage />)

    const ingredientInput = screen.getByTestId("ingredient-input")
    const addButton = screen.getByTestId("add-ingredient-button")

    fireEvent.change(ingredientInput, { target: { value: "tomato" } })
    fireEvent.click(addButton)

    await waitFor(() => {
      expect(screen.getByText("tomato")).toBeInTheDocument()
    })
  })

  it("prevents adding duplicate ingredients", async () => {
    render(<RecipesPage />)

    const ingredientInput = screen.getByTestId("ingredient-input")
    const addButton = screen.getByTestId("add-ingredient-button")

    // Add tomato twice
    fireEvent.change(ingredientInput, { target: { value: "tomato" } })
    fireEvent.click(addButton)

    fireEvent.change(ingredientInput, { target: { value: "tomato" } })
    fireEvent.click(addButton)

    await waitFor(() => {
      const tomatoElements = screen.getAllByText("tomato")
      expect(tomatoElements).toHaveLength(1) // Only one tomato badge
    })
  })

  it("removes ingredient when X is clicked", async () => {
    render(<RecipesPage />)

    const ingredientInput = screen.getByTestId("ingredient-input")
    const addButton = screen.getByTestId("add-ingredient-button")

    fireEvent.change(ingredientInput, { target: { value: "tomato" } })
    fireEvent.click(addButton)

    await waitFor(() => {
      expect(screen.getByText("tomato")).toBeInTheDocument()
    })

    // Find and click the X button
    const removeButton = screen.getByRole("button", { name: /×/i })
    fireEvent.click(removeButton)

    await waitFor(() => {
      expect(screen.queryByText("tomato")).not.toBeInTheDocument()
    })
  })

  it("searches for recipes when button is clicked", async () => {
    const mockRecipes = [
      {
        _id: "1",
        RecipeName: "Tomato Soup",
        CookTimeInMins: 30,
        Cuisine: "Indian",
        Course: "Soup",
        Servings: 4,
      },
    ]

    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ recipes: mockRecipes }),
    })

    render(<RecipesPage />)

    const ingredientInput = screen.getByTestId("ingredient-input")
    const addButton = screen.getByTestId("add-ingredient-button")
    const searchButton = screen.getByTestId("find-recipes-button")

    fireEvent.change(ingredientInput, { target: { value: "tomato" } })
    fireEvent.click(addButton)

    await waitFor(() => {
      expect(screen.getByText("tomato")).toBeInTheDocument()
    })

    fireEvent.click(searchButton)

    await waitFor(() => {
      expect(screen.getByText("Tomato Soup")).toBeInTheDocument()
    })
  })

  it("shows empty state when no ingredients are added", () => {
    render(<RecipesPage />)

    expect(screen.getByTestId("empty-ingredients-message")).toBeInTheDocument()
    expect(screen.getByText("Start by entering some ingredients")).toBeInTheDocument()
  })

  it("handles search error gracefully", async () => {
    ;(global.fetch as jest.Mock).mockRejectedValue(new Error("API Error"))

    render(<RecipesPage />)

    const ingredientInput = screen.getByTestId("ingredient-input")
    const addButton = screen.getByTestId("add-ingredient-button")
    const searchButton = screen.getByTestId("find-recipes-button")

    fireEvent.change(ingredientInput, { target: { value: "tomato" } })
    fireEvent.click(addButton)

    await waitFor(() => {
      expect(screen.getByText("tomato")).toBeInTheDocument()
    })

    fireEvent.click(searchButton)

    // Should not crash and should handle error gracefully
    await waitFor(() => {
      expect(screen.getByText("tomato")).toBeInTheDocument()
    })
  })

  it("applies filters correctly", async () => {
    render(<RecipesPage />)

    const cookTimeSelect = screen.getByDisplayValue("⏰ Any time")
    const difficultySelect = screen.getByDisplayValue("🎯 Any difficulty")
    const dietarySelect = screen.getByDisplayValue("🍽️ No restrictions")

    fireEvent.change(cookTimeSelect, { target: { value: "30" } })
    fireEvent.change(difficultySelect, { target: { value: "easy" } })
    fireEvent.change(dietarySelect, { target: { value: "vegetarian" } })

    expect(cookTimeSelect).toHaveValue("30")
    expect(difficultySelect).toHaveValue("easy")
    expect(dietarySelect).toHaveValue("vegetarian")
  })
})
