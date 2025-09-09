import OpenAI from "openai"

// Fallback facts for when OpenAI is unavailable
const fallbackFacts: { [key: string]: string[] } = {
  "khaleja": [
    "Khaleja was directed by Trivikram Srinivas and stars Mahesh Babu in the lead role.",
    "The movie was released in 2010 and became a major commercial success.",
    "Khaleja features a unique storyline where the protagonist becomes a messiah figure.",
    "The film's music was composed by Mani Sharma and became very popular.",
    "Khaleja was shot in various locations including Hyderabad, Dubai, and Rajasthan.",
    "The movie's title 'Khaleja' means 'Messiah' in Arabic.",
    "Mahesh Babu's performance in Khaleja was widely praised by critics.",
    "The film has a runtime of approximately 2 hours and 45 minutes.",
    "Khaleja was produced by Singanamala Ramesh under the banner of Kanakaratna Movies.",
    "The movie's climax was shot in the deserts of Rajasthan."
  ],
  "default": [
    "This movie has been enjoyed by millions of viewers worldwide.",
    "The film features talented actors and a compelling storyline.",
    "This movie has received critical acclaim for its direction and cinematography.",
    "The soundtrack of this movie became very popular among audiences.",
    "This film showcases excellent production values and attention to detail.",
    "The movie's plot keeps viewers engaged from start to finish.",
    "This film has been praised for its innovative storytelling techniques.",
    "The movie features stunning visuals and impressive special effects.",
    "This film has a strong emotional core that resonates with audiences.",
    "The movie's dialogue and screenplay are particularly noteworthy."
  ]
}

export async function generateMovieFact(movieTitle: string): Promise<string> {
  try {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OpenAI API key not configured")
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a movie trivia expert. Generate one interesting, fun, or surprising fact about the given movie. Keep it concise (1-2 sentences) and engaging. Make sure the fact is accurate and entertaining.",
        },
        {
          role: "user",
          content: `Tell me an interesting fact about the movie "${movieTitle}".`,
        },
      ],
      max_tokens: 150,
      temperature: 0.8,
    })

    return completion.choices[0]?.message?.content || "Sorry, I couldn't generate a fact about that movie right now."
  } catch (error) {
    console.error("Error generating movie fact:", error)
    
    // Use fallback facts when OpenAI is unavailable
    const movieKey = movieTitle.toLowerCase().replace(/\s+/g, '')
    const facts = fallbackFacts[movieKey] || fallbackFacts.default
    const randomFact = facts[Math.floor(Math.random() * facts.length)]
    
    return `🎬 ${randomFact} (Note: Using fallback fact due to OpenAI quota limit)`
  }
}
