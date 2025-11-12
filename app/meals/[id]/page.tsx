"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { mealsData, recipesData } from "@/lib/meals-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function RecipePage({ params }: { params: { id: string } }) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const mealId = params.id
  const [checkedItems, setCheckedItems] = useState<boolean[]>([])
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

  const meal = mealsData.find((m) => m.id === mealId)
  const recipe = recipesData.find((r) => r.mealId === mealId)

  if (!meal || !recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Recipe not found</h1>
          <Link href="/meals">
            <Button>Back to Meals</Button>
          </Link>
        </div>
      </div>
    )
  }

  const toggleIngredient = (index: number) => {
    setCheckedItems((prev) => {
      const newChecked = [...prev]
      newChecked[index] = !newChecked[index]
      return newChecked
    })
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/meals" className="mb-6 inline-block group">
          <Button
            variant="outline"
            className="group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:translate-x-1 bg-transparent"
          >
            ← Back to Meals
          </Button>
        </Link>

        <div className={`grid md:grid-cols-2 gap-8 mb-12 ${mounted ? "slide-in" : "opacity-0"}`}>
          <div className="rounded-lg overflow-hidden bg-muted h-96 group">
            <img
              src={meal.image || "/placeholder.svg?height=400&width=400&query=delicious meal"}
              alt={meal.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          <div>
            <h1 className="text-4xl font-bold mb-2">{meal.name}</h1>
            <p className="text-lg text-muted-foreground mb-6">{meal.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-card rounded-lg border border-border hover:border-primary transition-colors duration-300">
              <div className="hover:bg-background p-2 rounded transition-colors duration-200">
                <p className="text-sm text-muted-foreground">Servings</p>
                <p className="text-2xl font-semibold">{meal.servings}</p>
              </div>
              <div className="hover:bg-background p-2 rounded transition-colors duration-200">
                <p className="text-sm text-muted-foreground">Cook Time</p>
                <p className="text-2xl font-semibold">{meal.cookTime}m</p>
              </div>
            </div>

            {/* Nutrition Info */}
            <Card className="mb-6 hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle>Nutrition per Serving</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Calories", value: recipe.nutrition.calories },
                    { label: "Protein", value: recipe.nutrition.protein },
                    { label: "Carbs", value: recipe.nutrition.carbs },
                    { label: "Fat", value: recipe.nutrition.fat },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded hover:bg-primary/5 transition-colors duration-200 cursor-default"
                    >
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Ingredients */}
          <Card className="hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl">Ingredients</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {recipe.ingredients.map((ingredient, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-2 rounded hover:bg-card/50 transition-all duration-200 cursor-pointer group"
                    onClick={() => toggleIngredient(index)}
                  >
                    <input
                      type="checkbox"
                      checked={checkedItems[index] || false}
                      onChange={() => toggleIngredient(index)}
                      className="mt-1 cursor-pointer accent-primary"
                    />
                    <div
                      className={`flex-1 transition-all duration-300 ${checkedItems[index] ? "opacity-50 line-through" : ""}`}
                    >
                      <p className="font-medium group-hover:text-primary transition-colors">{ingredient.item}</p>
                      <p className="text-sm text-muted-foreground">{ingredient.quantity}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card className="hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl">Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="flex gap-4 p-2 rounded hover:bg-card/50 transition-all duration-200 group">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                      {index + 1}
                    </div>
                    <p className="pt-1 group-hover:text-primary transition-colors duration-200">{instruction}</p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
