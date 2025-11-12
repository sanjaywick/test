"use client"

import { useEffect, useState } from "react"
import { RefreshCw, MapPin, Thermometer } from "lucide-react"
import { Button } from "@/components/ui/button"

type BannerLocation = { latitude: number; longitude: number; name?: string } | null

type BannerWeather = {
  temperature: number
  condition: string
  description: string
  location: string
}

export function WeatherBanner({ location }: { location: BannerLocation }) {
  const [weather, setWeather] = useState<BannerWeather | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  const loadWeather = async (coords: { latitude: number; longitude: number }) => {
    try {
      setLoading(true)
      setError(null)

      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 8000) // Reduced from 10s to 8s

      const res = await fetch(`/api/weather?lat=${coords.latitude}&lon=${coords.longitude}`, {
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!res.ok) {
        throw new Error(`Weather service unavailable (${res.status})`)
      }

      const data = await res.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setWeather({
        temperature: data.weather.temperature,
        condition: data.weather.condition,
        description: data.weather.description,
        location: data.weather.location,
      })
      setRetryCount(0) // Reset retry count on success
    } catch (e: any) {
      console.error("[v0] Weather banner error:", e)
      if (e.name === "AbortError") {
        setError("Weather request timed out. Please try again.")
      } else {
        setError(e.message || "Unable to load weather data")
      }
    } finally {
      setLoading(false)
    }
  }

  const getLocationAndLoadWeather = async () => {
    try {
      setLoading(true)
      setError(null)

      let coords = location
      if (!coords) {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
          if (!navigator.geolocation) {
            reject(new Error("Geolocation not supported"))
            return
          }

          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 5000, // Reduced from 10s to 5s
            maximumAge: 300000, // Cache for 5 minutes
          })
        })
        coords = { latitude: pos.coords.latitude, longitude: pos.coords.longitude }
      }

      if (!coords) {
        throw new Error("Location not available")
      }

      await loadWeather(coords)
    } catch (e: any) {
      console.error("[v0] Location/Weather error:", e)
      if (e.code === 1) {
        setError("Location access denied. Please enable location services or select a location manually.")
      } else if (e.code === 3) {
        setError("Location request timed out. Please try again.")
      } else {
        setError(e.message || "Unable to get location")
      }
      setLoading(false)
    }
  }

  useEffect(() => {
    getLocationAndLoadWeather()
  }, [location])

  const handleRetry = () => {
    if (retryCount < 3) {
      setRetryCount((prev) => prev + 1)
      setTimeout(() => {
        getLocationAndLoadWeather()
      }, Math.pow(2, retryCount) * 1000) // Exponential backoff: 1s, 2s, 4s
    } else {
      setError("Maximum retry attempts reached. Please check your connection.")
    }
  }

  const getWeatherImage = () => {
    if (!weather) return "/weather-banner-placeholder.jpg"

    const { temperature, condition } = weather

    if (temperature >= 28) {
      return "/hotweather.jpg"
    } else if (temperature <= 16 || /rain|snow|storm/i.test(condition)) {
      return "/coldweather.jpg"
    } else {
      return "/balanceweather.jpg"
    }
  }

  const getWeatherMessage = () => {
    if (!weather) return "Loading weather recommendations..."

    const { temperature, condition } = weather

    if (temperature >= 28) {
      return "Cool picks for a hot day"
    } else if (temperature <= 16 || /rain|snow/i.test(condition)) {
      return "Warm, cozy picks for chilly weather"
    } else {
      return "Balanced picks for perfect weather"
    }
  }

  const getWeatherDescription = () => {
    if (!weather) return "Weather-based food recommendations"

    const { temperature, condition } = weather

    if (temperature >= 28) {
      return "Hot day banner with cool refreshing food and drinks"
    } else if (temperature <= 16 || /rain|snow/i.test(condition)) {
      return "Cold day banner with warm hearty food"
    } else {
      return "Mild weather banner with balanced meals"
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-lg bg-gradient-to-r from-blue-50 to-indigo-100">
      {loading ? (
        <div className="w-full h-48 sm:h-72 md:h-80 flex items-center justify-center bg-gradient-to-r from-slate-100 to-slate-200">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-slate-600 mx-auto mb-4" />
            <p className="text-slate-600 font-medium">Loading weather recommendations...</p>
            <p className="text-slate-500 text-sm mt-2">Getting your location and weather data</p>
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-48 sm:h-72 md:h-80 flex items-center justify-center bg-gradient-to-r from-red-50 to-orange-50">
          <div className="text-center px-4">
            <MapPin className="w-8 h-8 text-red-500 mx-auto mb-4" />
            <p className="text-red-600 font-medium mb-2">Weather Unavailable</p>
            <p className="text-red-500 text-sm mb-4 max-w-md">{error}</p>
            <Button
              onClick={handleRetry}
              variant="outline"
              size="sm"
              disabled={retryCount >= 3}
              className="border-red-300 text-red-600 hover:bg-red-50"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              {retryCount >= 3 ? "Max retries reached" : "Try Again"}
            </Button>
          </div>
        </div>
      ) : (
        <>
          <img
            src={getWeatherImage() || "/placeholder.svg"}
            alt={getWeatherDescription()}
            className="w-full h-48 sm:h-72 md:h-80 object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = "/weather-banner-with-food-recommendations.jpg"
            }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{getWeatherMessage()}</h3>
            {weather && (
              <div className="flex items-center gap-2 text-white/90 text-lg sm:text-xl">
                <Thermometer className="w-5 h-5" />
                <span>
                  {weather.temperature}°C • {weather.description}
                </span>
              </div>
            )}
            {weather?.location && (
              <p className="text-white/80 text-sm sm:text-base mt-1">
                <MapPin className="w-4 h-4 inline mr-1" />
                {weather.location}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  )
}
