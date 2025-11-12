import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    const data = await res.json()

    if (!res.ok) {
      return NextResponse.json({ error: data.error || "Invalid credentials" }, { status: res.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Login API Error:", error)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
