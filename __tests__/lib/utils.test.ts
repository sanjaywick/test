import { cn } from "@/lib/utils"
import { jest } from "@jest/globals"
import React from "react"

describe("Utils", () => {
  describe("cn function", () => {
    it("should combine class names correctly", () => {
      const result = cn("class1", "class2", "class3")
      expect(result).toBe("class1 class2 class3")
    })

    it("should handle conditional classes", () => {
      const isActive = true
      const isDisabled = false
      const result = cn("base-class", isActive && "active-class", isDisabled && "disabled-class")
      expect(result).toBe("base-class active-class")
    })

    it("should handle undefined and null values", () => {
      const result = cn("class1", undefined, null, "class2")
      expect(result).toBe("class1 class2")
    })

    it("should handle empty strings", () => {
      const result = cn("class1", "", "class2")
      expect(result).toBe("class1 class2")
    })

    it("should handle arrays of classes", () => {
      const result = cn(["class1", "class2"], "class3")
      expect(result).toBe("class1 class2 class3")
    })

    it("should handle objects with boolean values", () => {
      const result = cn({
        "active-class": true,
        "disabled-class": false,
        "base-class": true,
      })
      expect(result).toBe("active-class base-class")
    })

    it("should handle mixed input types", () => {
      const result = cn(
        "base-class",
        ["array-class1", "array-class2"],
        {
          "conditional-class": true,
          "false-class": false,
        },
        "string-class"
      )
      expect(result).toBe("base-class array-class1 array-class2 conditional-class string-class")
    })

    it("should return empty string for no arguments", () => {
      const result = cn()
      expect(result).toBe("")
    })

    it("should handle all falsy values", () => {
      const result = cn(false, null, undefined, "", 0)
      expect(result).toBe("")
    })
  })
})
