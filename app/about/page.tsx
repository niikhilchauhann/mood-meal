"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="mb-6 inline-block">
          <Button variant="outline">← Back Home</Button>
        </Link>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">About Mood Meal</h1>
            <p className="text-lg text-muted-foreground">
              Welcome to Mood Meal, where we believe that food is more than just nutrition—it's an emotional experience.
            </p>
          </div>

          <div className="bg-card p-8 rounded-lg border border-border space-y-4">
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p className="text-muted-foreground">
              We aim to help people discover the perfect meals for their emotional state. Whether you're celebrating a
              victory, dealing with sadness, or just need an energy boost, Mood Meal connects you with recipes that
              complement your mood and enhance your dining experience.
            </p>
          </div>

          <div className="bg-card p-8 rounded-lg border border-border space-y-4">
            <h2 className="text-2xl font-bold">How It Started</h2>
            <p className="text-muted-foreground">
              Mood Meal was born from the simple observation that our food choices often reflect our emotional state. We
              wanted to create a platform that celebrates this connection and helps people make intentional choices
              about what they eat based on how they feel.
            </p>
          </div>

          <div className="bg-card p-8 rounded-lg border border-border space-y-4">
            <h2 className="text-2xl font-bold">Our Philosophy</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary font-bold">🎯</span>
                <span>
                  <strong>Emotional Connection:</strong> Food should nourish both body and soul
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">🍽️</span>
                <span>
                  <strong>Quality Recipes:</strong> Every recipe is carefully curated and tested
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">❤️</span>
                <span>
                  <strong>Wellness First:</strong> We focus on dishes that promote physical and mental well-being
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">🌟</span>
                <span>
                  <strong>Community:</strong> Food brings people together
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-card p-8 rounded-lg border border-border space-y-4">
            <h2 className="text-2xl font-bold">Get Started</h2>
            <p className="text-muted-foreground">
              Ready to discover meals that match your mood? Sign up or login to explore our collection of recipes
              specially curated for different emotional states.
            </p>
            <div className="flex gap-4">
              <Link href="/login">
                <Button>Login</Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
