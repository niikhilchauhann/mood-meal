import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password, name } = await request.json()

    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name }),
    })

    const data = await res.json()

    if (!res.ok) {
      return NextResponse.json({ error: data.error || "Registration failed" }, { status: res.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Register API Error:", error)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
