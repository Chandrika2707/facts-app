"use client"

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState, useCallback } from "react"
import Image from "next/image"

interface MovieFact {
  fact: string
  movie: string
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [movieFact, setMovieFact] = useState<MovieFact | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isGeneratingFact, setIsGeneratingFact] = useState(false)

  const fetchMovieFact = useCallback(async () => {
    setIsGeneratingFact(true)
    try {
      const response = await fetch("/api/movie-fact")
      if (response.ok) {
        const data = await response.json()
        setMovieFact(data)
      } else if (response.status === 400) {
        // User hasn't set favorite movie yet
        router.push("/movie-setup")
      }
    } catch (error) {
      console.error("Error fetching movie fact:", error)
    } finally {
      setIsGeneratingFact(false)
    }
  }, [router])

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  useEffect(() => {
    if (session) {
      fetchMovieFact()
    }
  }, [session, fetchMovieFact])

  const handleLogout = async () => {
    setIsLoading(true)
    try {
      await signOut({ callbackUrl: "/login" })
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      setIsLoading(false)
    }
  }


  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Floating Header Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 mb-12 border border-white/20 shadow-2xl transform hover:scale-105 transition-all duration-500">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
            <div className="flex items-center space-x-6">
              {session.user?.image && (
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Image
                    src={session.user.image}
                    alt="Profile"
                    width={100}
                    height={100}
                    className="relative rounded-full border-4 border-white/30 shadow-2xl transform group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="text-center lg:text-left">
                <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
                  Hey {session.user?.name?.split(' ')[0]}!
                </h1>
                <p className="text-purple-200 text-lg font-medium">{session.user?.email}</p>
                <div className="flex items-center justify-center lg:justify-start mt-2">
                  <span className="text-pink-300 text-sm font-semibold bg-white/10 px-3 py-1 rounded-full">
                    Movie Magic Awaits
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              disabled={isLoading}
              className="group relative bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8 py-4 rounded-2xl text-sm font-bold disabled:opacity-50 shadow-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-red-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-pink-400 rounded-2xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
              {isLoading ? (
                <div className="relative flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  <span>Signing out...</span>
                </div>
              ) : (
                <div className="relative flex items-center">
                  <span className="mr-2">→</span>
                  <span>Sign Out</span>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Main Fact Display */}
        <div className="relative">
          {/* Floating Fact Card */}
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-2 border border-white/10 shadow-2xl">
            <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-8">
              <div className="text-center mb-8">
                <div className="text-center mb-4">
                  <h2 className="text-3xl font-black bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                    Cinema Secrets
                  </h2>
                </div>
                <p className="text-purple-200 text-lg font-medium">
                  Refresh the page to unlock a new cinematic revelation!
                </p>
              </div>

              {movieFact ? (
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <div className="relative bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl transform group-hover:scale-105 transition-all duration-500">
                    <div>
                        <div className="flex items-center space-x-3 mb-4">
                          <h3 className="text-2xl font-black text-white">
                            {movieFact.movie}
                          </h3>
                          <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse"></div>
                        </div>
                        <div className="relative">
                          <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                          <p className="text-white/90 leading-relaxed text-xl font-medium pl-6 italic">
                            "{movieFact.fact}"
                          </p>
                        </div>
                    </div>
                  </div>
                </div>
              ) : isGeneratingFact ? (
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-2xl p-12 text-center border border-white/20 shadow-2xl">
                    <div className="relative">
                      <div className="w-20 h-20 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                      <div className="absolute inset-0 w-20 h-20 border-4 border-pink-400 border-b-transparent rounded-full animate-spin mx-auto mb-6" style={{animationDirection: 'reverse', animationDuration: '1.5s'}}></div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Crafting Your Fact...</h3>
                    <p className="text-purple-200 text-lg">Weaving movie magic just for you</p>
                    <div className="flex justify-center space-x-1 mt-4">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <div className="relative bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-2xl p-12 text-center border border-white/20 shadow-2xl transform group-hover:scale-105 transition-all duration-500">
                    <h3 className="text-3xl font-black text-white mb-4">Ready for Magic!</h3>
                    <p className="text-purple-200 text-xl font-medium mb-2">Your cinematic adventure awaits</p>
                    <p className="text-pink-300 text-lg">Refresh to discover your next fact</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
