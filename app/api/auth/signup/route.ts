import { type NextRequest, NextResponse } from "next/server"

// Mock user database
const users: Array<{ id: string; email: string; password: string; name: string }> = [
  { id: "1", email: "demo@example.com", password: "demo123", name: "Demo User" },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password, name } = await request.json()

    // Check if user already exists
    if (users.find((u) => u.email === email)) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 })
    }

    const newUser = {
      id: String(users.length + 1),
      email,
      password,
      name,
    }

    users.push(newUser)
    const { password: _, ...userWithoutPassword } = newUser
    return NextResponse.json(userWithoutPassword)
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
