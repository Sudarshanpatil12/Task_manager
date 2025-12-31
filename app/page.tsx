"use client"

import { useEffect, useState } from "react"
import AuthPage from "@/components/auth-page"
import Dashboard from "@/components/dashboard"

export default function Home() {
  const [user, setUser] = useState<{ id: string; username: string } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser")
    if (currentUser) {
      setUser(JSON.parse(currentUser))
    }
    setLoading(false)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    setUser(null)
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return user ? <Dashboard user={user} onLogout={handleLogout} /> : <AuthPage setUser={setUser} />
}
