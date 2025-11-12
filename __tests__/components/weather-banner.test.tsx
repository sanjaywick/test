import { render, screen, waitFor, act } from "@testing-library/react"
import { WeatherBanner } from "@/components/weather-banner"
import { jest } from "@jest/globals"
import React from "react"

// Mock fetch
global.fetch = jest.fn()

describe("WeatherBanner", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("shows loading state initially", () => {
    render(<WeatherBanner location={null} />)

    expect(screen.getByText("Loading weather recommendations...")).toBeInTheDocument()
  })

  it("displays weather data when location is provided", async () => {
    const mockLocation = {
      latitude: 12.9716,
      longitude: 77.5946,
      name: "Bangalore",
    }

    const mockWeatherData = {
      weather: {
        temperature: 25,
        condition: "Clear",
        description: "Clear sky",
        location: "Bangalore, Karnataka",
      },
    }

    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockWeatherData),
    })

    render(<WeatherBanner location={mockLocation} />)

    await waitFor(() => {
      expect(screen.getByText("Balanced picks for perfect weather")).toBeInTheDocument()
    })

    expect(screen.getByText("25°C • Clear sky")).toBeInTheDocument()
    expect(screen.getByText("Bangalore, Karnataka")).toBeInTheDocument()
  })

  it("shows hot weather message for high temperature", async () => {
    const mockLocation = {
      latitude: 12.9716,
      longitude: 77.5946,
      name: "Bangalore",
    }

    const mockWeatherData = {
      weather: {
        temperature: 35,
        condition: "Sunny",
        description: "Hot and sunny",
        location: "Bangalore, Karnataka",
      },
    }

    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockWeatherData),
    })

    render(<WeatherBanner location={mockLocation} />)

    await waitFor(() => {
      expect(screen.getByText("Cool picks for a hot day")).toBeInTheDocument()
    })
  })

  it("shows cold weather message for low temperature", async () => {
    const mockLocation = {
      latitude: 12.9716,
      longitude: 77.5946,
      name: "Bangalore",
    }

    const mockWeatherData = {
      weather: {
        temperature: 10,
        condition: "Rainy",
        description: "Cold and rainy",
        location: "Bangalore, Karnataka",
      },
    }

    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockWeatherData),
    })

    render(<WeatherBanner location={mockLocation} />)

    await waitFor(() => {
      expect(screen.getByText("Warm, cozy picks for chilly weather")).toBeInTheDocument()
    })
  })

  it("handles API error gracefully", async () => {
    const mockLocation = {
      latitude: 12.9716,
      longitude: 77.5946,
      name: "Bangalore",
    }

    ;(global.fetch as jest.Mock).mockRejectedValue(new Error("API Error"))

    render(<WeatherBanner location={mockLocation} />)

    await waitFor(() => {
      expect(screen.getByText("Weather Unavailable")).toBeInTheDocument()
    })

    expect(screen.getByText("Try Again")).toBeInTheDocument()
  })

  it("uses current location when no location provided", async () => {
    const mockPosition = {
      coords: {
        latitude: 12.9716,
        longitude: 77.5946,
      },
    }

    const mockGeolocation = {
      getCurrentPosition: jest.fn((success) => {
        success(mockPosition)
      }),
    }

    Object.defineProperty(navigator, "geolocation", {
      value: mockGeolocation,
    })

    const mockWeatherData = {
      weather: {
        temperature: 25,
        condition: "Clear",
        description: "Clear sky",
        location: "Bangalore, Karnataka",
      },
    }

    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockWeatherData),
    })

    render(<WeatherBanner location={null} />)

    await waitFor(() => {
      expect(mockGeolocation.getCurrentPosition).toHaveBeenCalled()
    })

    await waitFor(() => {
      expect(screen.getByText("Balanced picks for perfect weather")).toBeInTheDocument()
    })
  })

  it("handles geolocation error", async () => {
    // Mock geolocation to throw error
    const originalGeolocation = navigator.geolocation
    delete (navigator as any).geolocation

    render(<WeatherBanner location={null} />)

    await waitFor(() => {
      expect(screen.getByText("Weather Unavailable")).toBeInTheDocument()
    })

    // Restore original geolocation
    ;(navigator as any).geolocation = originalGeolocation
  })
})
