import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { generateMovieFact } from "@/lib/openai"
import type { Session } from "next-auth"

export async function GET() {
  try {
    const session = await getServerSession(authOptions) as Session | null
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user's favorite movie
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { favoriteMovie: true },
    })

    if (!user?.favoriteMovie) {
      return NextResponse.json({ error: "No favorite movie set" }, { status: 400 })
    }

    // Generate a new fact about the movie
    const fact = await generateMovieFact(user.favoriteMovie)

    return NextResponse.json({ 
      fact,
      movie: user.favoriteMovie 
    })
  } catch (error) {
    console.error("Error generating movie fact:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
