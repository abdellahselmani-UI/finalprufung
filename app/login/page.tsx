"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Navigation from "../../components/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [isSignUp, setIsSignUp] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: ""
  })
  // Owner/admin credentials (DEMO ONLY)
  // Change these via NEXT_PUBLIC_OWNER_EMAIL and NEXT_PUBLIC_OWNER_PASSWORD in your env.
  // WARNING: Using NEXT_PUBLIC_* exposes values to the client. For production, perform auth server-side.
  const OWNER_EMAIL = process.env.NEXT_PUBLIC_OWNER_EMAIL || "admin@example.com"
  const OWNER_PASSWORD = process.env.NEXT_PUBLIC_OWNER_PASSWORD || "adminpass"

  const setCookie = (name: string, value: string, days = 7) => {
    if (typeof document === 'undefined') return
    const expires = new Date(Date.now() + days * 864e5).toUTCString()
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`
  }
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const isOwnerEmail = formData.email === OWNER_EMAIL

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Validate form
      if (isSignUp && (!formData.firstName || !formData.lastName)) {
        throw new Error("Please fill in all fields")
      }

      if (!formData.email || !formData.password) {
        throw new Error("Email and password are required")
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Determine admin/owner status and store user data in session
      // For demo: require both owner email AND matching owner password to be admin
      const isOwner = formData.email === OWNER_EMAIL && formData.password === OWNER_PASSWORD
      const userData = {
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        isAdmin: isOwner
      }

      // Device tracking & limit (demo): stored in localStorage devices_<email>
      if (typeof window !== 'undefined') {
        const devicesKey = `devices_${formData.email}`
        const existingDevices: string[] = JSON.parse(localStorage.getItem(devicesKey) || '[]')
        const deviceId = btoa(navigator.userAgent + '|' + navigator.language + '|' + screen.width + 'x' + screen.height)
        const limit = Number(localStorage.getItem('device_limit') || '3')

        if (!existingDevices.includes(deviceId)) {
          if (existingDevices.length >= limit && !isOwner) {
            throw new Error(`Device limit reached (${limit}). Contact admin.`)
          }
          existingDevices.push(deviceId)
          try { localStorage.setItem(devicesKey, JSON.stringify(existingDevices)) } catch {}
        }

        // Persist user session and cookies
        sessionStorage.setItem("user", JSON.stringify(userData))
        // Set simple auth cookies so middleware can protect static files (/QUIZ/*.html)
        // NOTE: This is a demo approach. For production use secure, signed cookies and server-side auth.
        setCookie('edu_user', formData.email, 7)
        setCookie('edu_admin', isOwner ? 'true' : 'false', 7)

        // Log activity
        try {
          const aKey = 'activity_log'
          const prev = JSON.parse(localStorage.getItem(aKey) || '[]')
          prev.unshift({ ts: Date.now(), type: 'login', msg: `${formData.email} logged in` })
          localStorage.setItem(aKey, JSON.stringify(prev.slice(0, 200)))
        } catch {}
      }

      // Debug: log stored user and redirect to admin page
      // Keep router.push but add a fallback (window.location) in case navigation doesn't happen
      console.log('Login successful — stored user:', sessionStorage.getItem('user'))
      try {
        // Redirect based on owner/admin status: admins -> /admin, regular users -> /
        if (isOwner) {
          await router.push('/admin')
        } else {
          await router.push('/')
        }
      } catch (navErr) {
        console.warn('router.push failed, falling back to window.location:', navErr)
        if (isOwner) {
          window.location.href = '/admin'
        } else {
          window.location.href = '/'
        }
      }

      // Additional fallback: if after a short delay we're still not on the expected page, force it
      setTimeout(() => {
        if (typeof window === 'undefined') return
        const path = window.location.pathname
        if (isOwner && !path.startsWith('/admin')) {
          window.location.href = '/admin'
        }
        if (!isOwner && path === '/login') {
          window.location.href = '/'
        }
      }, 600)
    } catch (error: any) {
      setError(error.message || "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-amber-50">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">
              {isSignUp ? "Create Account" : isOwnerEmail ? "Admin Sign In" : "Welcome Back"}
            </CardTitle>
            {!isSignUp && isOwnerEmail && (
              <p className="text-sm text-red-600 mt-2">You're signing in as Admin — you'll be taken to the Admin Dashboard on success.</p>
            )}
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              {error && (
                <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  isSignUp ? "Create Account" : isOwnerEmail ? "Sign In as Admin" : "Sign In"
                )}
              </Button>

              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
