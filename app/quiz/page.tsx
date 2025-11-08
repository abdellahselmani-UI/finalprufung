"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function QuizRouter() {
  const router = useRouter()

  useEffect(() => {
    // Protect quiz navigation on the client as well (middleware also protects requests)
    const user = sessionStorage.getItem('user')
    if (!user) {
      router.push('/login')
      return
    }

    // Redirect to /quiz/1 by default
    router.push("/quiz/1")
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4">⏳</div>
        <p className="text-lg text-foreground/60">Loading quiz...</p>
      </div>
    </div>
  )
}
