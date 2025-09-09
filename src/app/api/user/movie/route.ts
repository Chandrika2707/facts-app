import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import type { Session } from "next-auth"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions) as Session | null
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { favoriteMovie } = await request.json()

    if (!favoriteMovie || typeof favoriteMovie !== "string") {
      return NextResponse.json({ error: "Favorite movie is required" }, { status: 400 })
    }

    // Update or create user's favorite movie
    await prisma.user.upsert({
      where: { email: session.user.email },
      update: { favoriteMovie: favoriteMovie.trim() },
      create: {
        email: session.user.email,
        name: session.user.name,
        image: session.user.image,
        favoriteMovie: favoriteMovie.trim(),
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error saving favorite movie:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
