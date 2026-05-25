import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, password, action } = await request.json()

    // This is a mock authentication endpoint
    // In a real application, you would validate credentials against a database
    if (action === "login") {
      // Simulate login validation
      if (email === "demo@example.com" && password === "password") {
        return NextResponse.json({
          success: true,
          message: "Login successful",
          user: { id: 1, email, name: "Demo User" },
        })
      } else {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid credentials",
          },
          { status: 401 },
        )
      }
    } else if (action === "register") {
      // Simulate registration
      // In a real app, you would create a new user in the database
      return NextResponse.json({
        success: true,
        message: "Registration successful",
        user: { id: 2, email, name: "New User" },
      })
    }

    return NextResponse.json(
      {
        success: false,
        message: "Invalid action",
      },
      { status: 400 },
    )
  } catch (error) {
    console.error("Auth error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 },
    )
  }
}
