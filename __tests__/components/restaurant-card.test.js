"use client"

import { render, screen, fireEvent } from "@testing-library/react"
import RestaurantCard from "@/components/restaurant-card"
import jest from "jest" // Import jest to fix the undeclared variable error

const mockRestaurant = {
  id: "1",
  name: "Test Restaurant",
  cuisine: "Italian",
  rating: 4.5,
  address: "123 Test St, New York, NY",
  distance: "0.5 km",
  isOpen: true,
  hours: "24/7",
}

describe("RestaurantCard", () => {
  it("renders restaurant information correctly", () => {
    render(<RestaurantCard restaurant={mockRestaurant} />)

    expect(screen.getByText("Test Restaurant")).toBeInTheDocument()
    expect(screen.getByText("Italian")).toBeInTheDocument()
    expect(screen.getByText("4.5")).toBeInTheDocument()
    expect(screen.getByText("0.5 km")).toBeInTheDocument()
  })

  it("shows open status correctly", () => {
    render(<RestaurantCard restaurant={mockRestaurant} />)

    expect(screen.getByText("Open")).toBeInTheDocument()
    expect(screen.getByText("24/7")).toBeInTheDocument()
  })

  it("calls onClick when card is clicked", () => {
    const mockOnClick = jest.fn()
    render(<RestaurantCard restaurant={mockRestaurant} onClick={mockOnClick} />)

    fireEvent.click(screen.getByTestId("restaurant-card"))

    expect(mockOnClick).toHaveBeenCalledWith(mockRestaurant)
  })

  it("shows closed status for closed restaurants", () => {
    const closedRestaurant = { ...mockRestaurant, isOpen: false }
    render(<RestaurantCard restaurant={closedRestaurant} />)

    expect(screen.getByText("Closed")).toBeInTheDocument()
  })
})
