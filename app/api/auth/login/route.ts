import { type NextRequest, NextResponse } from "next/server"

// Mock user database - in production, use real database
const users = [
  { id: "1", email: "demo@example.com", password: "demo123", name: "Demo User" },
  { id: "2", email: "test@example.com", password: "test123", name: "Test User" },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json(userWithoutPassword)
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
