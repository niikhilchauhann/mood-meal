"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { mealsData } from "@/lib/meals-data"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const moods = [
  { id: "happy", emoji: "😊", label: "Happy" },
  { id: "sad", emoji: "😢", label: "Sad" },
  { id: "angry", emoji: "😠", label: "Angry" },
  { id: "energetic", emoji: "⚡", label: "Energetic" },
  { id: "romantic", emoji: "💕", label: "Romantic" },
]

export default function MealsPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [selectedMood, setSelectedMood] = useState("happy")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  const filteredMeals = mealsData.filter((meal) => meal.mood === selectedMood)

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className={`mb-12 ${mounted ? "slide-in" : "opacity-0"}`}>
          <h1 className="text-4xl font-bold mb-2">How are you feeling?</h1>
          <p className="text-muted-foreground">Select your mood to get personalized meal recommendations</p>
        </div>

        <div className="flex gap-4 mb-12 flex-wrap">
          {moods.map((mood, idx) => (
            <button
              key={mood.id}
              onClick={() => setSelectedMood(mood.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 transform hover:scale-105 active:scale-95 ${
                selectedMood === mood.id
                  ? "bg-primary text-primary-foreground shadow-lg scale-105 ring-2 ring-primary ring-offset-2"
                  : "bg-card text-foreground hover:bg-card/80 hover:shadow-md border border-border"
              }`}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <span className="text-2xl transition-transform duration-300 hover:scale-125">{mood.emoji}</span>
              {mood.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMeals.map((meal, idx) => (
            <div key={meal.id} className="bounce-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <Link href={`/meals/${meal.id}`}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-primary hover:-translate-y-1 cursor-pointer h-full group">
                  <div className="relative overflow-hidden bg-muted h-48">
                    <img
                      src={meal.image || "/placeholder.svg?height=192&width=400&query=delicious meal"}
                      alt={meal.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{meal.name}</CardTitle>
                    <CardDescription className="line-clamp-2">{meal.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">⏱️ {meal.cookTime}m</span>
                      <span className="flex items-center gap-1">🍽️ {meal.servings}</span>
                    </div>
                    <Button className="w-full group-hover:shadow-lg transition-all duration-300">View Recipe</Button>
                  </CardContent>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
