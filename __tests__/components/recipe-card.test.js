"use client"

import { render, screen, fireEvent } from "@testing-library/react"
import RecipeCard from "@/components/recipe-card"
import { jest } from "@jest/globals"

const mockRecipe = {
  _id: "6874cf68afabda293f7d7814",
  Srno: 1,
  RecipeName: "Masala Karela Recipe",
  Ingredients: [
    "6 Karela (Bitter Gourd/ Pavakkai) - deseeded",
    "Salt - to taste",
    "1 Onion - thinly sliced",
    "3 tablespoon Gram flour (besan)",
    "2 teaspoons Turmeric powder (Haldi)",
    "1 tablespoon Red Chilli powder",
    "2 teaspoons Cumin seeds (Jeera)",
    "1 tablespoon Coriander Powder (Dhania)",
    "1 tablespoon Amchur (Dry Mango Powder)",
    "Sunflower Oil - as required",
  ],
  PrepTimeInMins: 15,
  CookTimeInMins: 30,
  TotalTimeInMins: 45,
  Servings: 6,
  Cuisine: "Indian",
  Course: "Side Dish",
  Diet: "Diabetic Friendly",
  Instructions: "To begin making the Masala Karela Recipe,de-seed the karela and slice...",
  URL: "https://www.archanaskitchen.com/masala-karela-recipe",
}

describe("RecipeCard", () => {
  it("renders recipe information correctly", () => {
    render(<RecipeCard recipe={mockRecipe} />)

    expect(screen.getByText("Masala Karela Recipe")).toBeInTheDocument()
    expect(screen.getByText("45 min")).toBeInTheDocument()
    expect(screen.getByText("Indian")).toBeInTheDocument()
    expect(screen.getByText("Side Dish")).toBeInTheDocument()
  })

  it("displays dietary labels from database", () => {
    render(<RecipeCard recipe={mockRecipe} />)

    expect(screen.getByText("Diabetic Friendly")).toBeInTheDocument()
  })

  it("calls onClick when card is clicked", () => {
    const mockOnClick = jest.fn()
    render(<RecipeCard recipe={mockRecipe} onClick={mockOnClick} />)

    fireEvent.click(screen.getByTestId("recipe-card"))

    expect(mockOnClick).toHaveBeenCalledWith(mockRecipe)
  })

  it("shows correct ingredients count from database", () => {
    render(<RecipeCard recipe={mockRecipe} />)

    expect(screen.getByText("10 ingredients")).toBeInTheDocument()
  })

  it("displays correct timing information", () => {
    render(<RecipeCard recipe={mockRecipe} />)

    expect(screen.getByText("Prep: 15 min")).toBeInTheDocument()
    expect(screen.getByText("Cook: 30 min")).toBeInTheDocument()
    expect(screen.getByText("Serves: 6")).toBeInTheDocument()
  })

  it("displays recipe URL when available", () => {
    render(<RecipeCard recipe={mockRecipe} />)

    const linkElement = screen.getByRole("link", { name: /view recipe/i })
    expect(linkElement).toHaveAttribute("href", mockRecipe.URL)
  })
})
