"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"

export default function MovieSetupPage() {
  const [favoriteMovie, setFavoriteMovie] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { data: session } = useSession()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!favoriteMovie.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch("/api/user/movie", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ favoriteMovie: favoriteMovie.trim() }),
      })

      if (response.ok) {
        router.push("/dashboard")
      } else {
        console.error("Failed to save favorite movie")
      }
    } catch (error) {
      console.error("Error saving favorite movie:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="text-5xl mb-4">🎬</div>
          <h2 className="text-3xl font-bold text-indigo-600">
            Welcome, {session?.user?.name}!
          </h2>
          <p className="mt-2 text-blue-600 text-lg">
            Tell us your favorite movie to get started
          </p>
        </div>
        
        <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-indigo-200">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="favoriteMovie" className="block text-sm font-medium text-indigo-600 mb-2">
                Your Favorite Movie
              </label>
              <input
                id="favoriteMovie"
                name="favoriteMovie"
                type="text"
                required
                className="w-full px-4 py-3 border-2 border-blue-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 text-gray-700 placeholder-blue-300"
                placeholder="What's your favorite movie?"
                value={favoriteMovie}
                onChange={(e) => setFavoriteMovie(e.target.value)}
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading || !favoriteMovie.trim()}
              className="w-full flex justify-center items-center py-4 px-6 border-2 border-transparent rounded-2xl shadow-lg text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 disabled:opacity-50 transition-all duration-200"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  <span>Saving your choice...</span>
                </div>
              ) : (
                <div className="flex items-center">
                  <span className="mr-2">→</span>
                  <span>Continue</span>
                </div>
              )}
            </button>
          </form>
        </div>
        
        <div className="text-center">
          <p className="text-indigo-400 text-sm">
            We'll create amazing facts just for you!
          </p>
        </div>
      </div>
    </div>
  )
}
