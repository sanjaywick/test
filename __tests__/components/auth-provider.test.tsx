import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { AuthProvider, useAuth } from "@/components/providers/auth-provider"
import { jest } from "@jest/globals"
import React from "react"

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

// Mock fetch
global.fetch = jest.fn()

const TestComponent = () => {
  const { user, login, logout } = useAuth()
  
  return (
    <div>
      {user ? (
        <div>
          <span data-testid="user-name">{user.name}</span>
          <button data-testid="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      ) : (
        <button
          data-testid="login-btn"
          onClick={() => login({ id: "1", name: "Test User", email: "test@test.com" }, "token")}
        >
          Login
        </button>
      )}
    </div>
  )
}

describe("AuthProvider", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  it("renders login button when user is not authenticated", () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    expect(screen.getByTestId("login-btn")).toBeInTheDocument()
  })

  it("logs in user and updates state", async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    fireEvent.click(screen.getByTestId("login-btn"))

    await waitFor(() => {
      expect(screen.getByTestId("user-name")).toHaveTextContent("Test User")
    })

    expect(localStorageMock.setItem).toHaveBeenCalledWith("token", "token")
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      "user",
      JSON.stringify({ id: "1", name: "Test User", email: "test@test.com" })
    )
  })

  it("logs out user and clears state", async () => {
    localStorageMock.getItem.mockImplementation((key) => {
      if (key === "token") return "existing-token"
      if (key === "user") return JSON.stringify({ id: "1", name: "Test User", email: "test@test.com" })
      return null
    })

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    await waitFor(() => {
      expect(screen.getByTestId("logout-btn")).toBeInTheDocument()
    })

    fireEvent.click(screen.getByTestId("logout-btn"))

    await waitFor(() => {
      expect(screen.getByTestId("login-btn")).toBeInTheDocument()
    })

    expect(localStorageMock.removeItem).toHaveBeenCalledWith("token")
    expect(localStorageMock.removeItem).toHaveBeenCalledWith("user")
  })

  it("restores user from localStorage on mount", async () => {
    localStorageMock.getItem.mockImplementation((key) => {
      if (key === "token") return "existing-token"
      if (key === "user") return JSON.stringify({ id: "1", name: "Test User", email: "test@test.com" })
      return null
    })

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    await waitFor(() => {
      expect(screen.getByTestId("user-name")).toHaveTextContent("Test User")
    })
  })
})
