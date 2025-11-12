"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Star, Heart, Zap, ChefHat } from "lucide-react"

export default function Home() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [hoveredMood, setHoveredMood] = useState(null)

  useEffect(() => {
    setMounted(true)
    if (!loading && user) {
      router.push("/meals")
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

  const moods = [
    { emoji: "😊", name: "Happy", color: "from-yellow-400 to-yellow-600", tagline: "Celebration Dishes" },
    { emoji: "😢", name: "Sad", color: "from-blue-400 to-blue-600", tagline: "Comfort Foods" },
    { emoji: "😠", name: "Angry", color: "from-red-400 to-red-600", tagline: "Spicy Dishes" },
    { emoji: "⚡", name: "Energetic", color: "from-orange-400 to-orange-600", tagline: "Power Foods" },
    { emoji: "💕", name: "Romantic", color: "from-pink-400 to-pink-600", tagline: "Date Night" },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Food Enthusiast",
      text: "This app perfectly understands my moods and suggests exactly what I need to eat!",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Home Cook",
      text: "The recipes are amazing and the connection between mood and food is genius.",
      rating: 5,
    },
    {
      name: "Emma Wilson",
      role: "Wellness Coach",
      text: "I recommend Mood Meal to all my clients. It's a game-changer!",
      rating: 5,
    },
  ]

  const features = [
    { icon: "🎯", title: "Mood Detection", desc: "Express your current emotion" },
    { icon: "🍽️", title: "Smart Recommendations", desc: "AI-matched meals for your mood" },
    { icon: "📖", title: "Easy Recipes", desc: "Step-by-step cooking guides" },
    { icon: "⭐", title: "Save Favorites", desc: "Build your personal recipe book" },
  ]

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/beautiful-colorful-food-dishes-on-table-vibrant-cu.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-background/30 to-background/30 z-10" />

        <div className="relative z-20 max-w-4xl mx-auto text-center">
          <div className={`${mounted ? "animate-slide-in" : "opacity-0"}`}>
            <div className="mb-6 inline-block">
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">Welcome to</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-8 text-balance leading-tight">
              <span className="bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in">
                Mood Meal
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-balance leading-relaxed font-light text-white">
              Discover the perfect dishes tailored to your emotions. Whether you're happy, sad, angry, energetic, or
              romantic, we have the recipes to match your mood and elevate your dining experience.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              {user ? (
                <Link href="/meals">
                  <Button
                    size="lg"
                    className="px-10 py-6 text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
                  >
                    <Zap className="mr-2 h-5 w-5" />
                    Explore Meals Now
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/login">
                    <Button
                      variant="outline"
                      size="lg"
                      className="px-10 py-6 text-lg font-semibold bg-background/50 hover:bg-primary/10 transition-all duration-300"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button
                      size="lg"
                      className="px-10 py-6 text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
                    >
                      <Heart className="mr-2 h-5 w-5" />
                      Get Started
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <div
          className="absolute top-20 left-10 text-6xl animate-bounce opacity-70 z-20"
          style={{ animationDelay: "0s" }}
        >
          🍝
        </div>
        <div
          className="absolute bottom-20 right-10 text-6xl animate-bounce opacity-70 z-20"
          style={{ animationDelay: "0.5s" }}
        >
          🍜
        </div>
        <div
          className="absolute top-1/2 right-20 text-6xl animate-bounce opacity-70 z-20"
          style={{ animationDelay: "1s" }}
        >
          🍲
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">How Mood Meal Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Four simple steps to find your perfect meal
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`group p-8 rounded-2xl border border-border hover:border-primary hover:shadow-2xl hover:scale-105 transition-all duration-500 bg-background/50 backdrop-blur-sm animate-fade-in`}
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="text-6xl mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 inline-block">
                  {feature.icon}
                </div>
                <div className="absolute top-4 right-4 text-3xl font-bold opacity-10 group-hover:opacity-20">
                  {idx + 1}
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Moods Interactive Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose Your Mood</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Select your current emotion and get personalized meal recommendations
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {moods.map((mood, idx) => (
              <Link href={user ? `/meals?mood=${mood.name.toLowerCase()}` : "/login"} key={mood.name}>
                <div
                  className={`group relative h-80 rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 transform hover:scale-110 hover:shadow-2xl animate-fade-in`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                  onMouseEnter={() => setHoveredMood(mood.name)}
                  onMouseLeave={() => setHoveredMood(null)}
                >
                  {/* Background gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${mood.color} opacity-80 group-hover:opacity-100 transition-opacity`}
                  />

                  {/* Background image */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      backgroundImage: `url('/--mood-name--food-dishes.jpg')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6">
                    <div className="text-7xl mb-4 transition-all duration-300 group-hover:scale-150">{mood.emoji}</div>
                    <h3 className="text-3xl font-bold text-white mb-2 text-center">{mood.name}</h3>
                    <p className="text-sm text-white/80 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                      {mood.tagline}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section with Images */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose Mood Meal?</h2>
              <div className="space-y-6">
                <div className="flex gap-4 group cursor-pointer">
                  <div className="text-4xl flex-shrink-0 group-hover:scale-125 transition-transform">🎯</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      Personalized Experience
                    </h3>
                    <p className="text-muted-foreground">
                      Every recommendation is tailored to your emotional state for maximum satisfaction.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 group cursor-pointer">
                  <div className="text-4xl flex-shrink-0 group-hover:scale-125 transition-transform">👨‍🍳</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      Expert Recipes
                    </h3>
                    <p className="text-muted-foreground">
                      Curated by food experts and nutritionists for taste and wellness.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 group cursor-pointer">
                  <div className="text-4xl flex-shrink-0 group-hover:scale-125 transition-transform">💪</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      Health Benefits
                    </h3>
                    <p className="text-muted-foreground">
                      Nutritional info and health benefits for each meal recommendation.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 group cursor-pointer">
                  <div className="text-4xl flex-shrink-0 group-hover:scale-125 transition-transform">⏱️</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Quick & Easy</h3>
                    <p className="text-muted-foreground">Find meals based on cooking time and difficulty level.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-2xl overflow-hidden group">
              <img
                src="/chef-cooking-delicious-food-in-kitchen-professiona.jpg"
                alt="Chef cooking"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-sm font-semibold text-primary mb-2">QUALITY GUARANTEED</p>
                <p className="text-lg font-bold">Authentic Recipes from Around the World</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What People Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of satisfied users discovering their perfect meals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-border bg-card/50 hover:border-primary hover:shadow-xl transition-all duration-300 group transform hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-lg text-muted-foreground mb-6 italic group-hover:text-foreground transition-colors">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-bold text-lg">{testimonial.name}</p>
                  <p className="text-primary text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Ready to Find Your Mood Meal?</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Start your emotional food journey today and transform the way you eat based on how you feel.
          </p>

          {user ? (
            <Link href="/meals">
              <Button
                size="lg"
                className="px-12 py-6 text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all"
              >
                <ChefHat className="mr-2 h-5 w-5" />
                Explore Mood Meals
              </Button>
            </Link>
          ) : (
            <Link href="/signup">
              <Button
                size="lg"
                className="px-12 py-6 text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all"
              >
                <Heart className="mr-2 h-5 w-5" />
                Join Our Community
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-bold text-lg mb-4">Mood Meal</h3>
              <p className="text-muted-foreground text-sm">
                Connecting emotions to cuisine for a better dining experience.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/meals">Browse Recipes</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>© 2025 Mood Meal. All rights reserved. Crafted with care.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
