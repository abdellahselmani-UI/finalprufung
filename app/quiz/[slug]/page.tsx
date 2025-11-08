"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function QuizPage() {
  const params = useParams()
  const [htmlContent, setHtmlContent] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!params.slug) return

    const fetchQuizHTML = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          `https://raw.githubusercontent.com/abdellahselmani-UI/PRO-12/main/${params.slug}.html`,
        )

        if (!response.ok) {
          throw new Error(`Quiz ${params.slug} not found`)
        }

        const html = await response.text()
        setHtmlContent(html)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load quiz")
        setHtmlContent("")
      } finally {
        setLoading(false)
      }
    }

    fetchQuizHTML()
  }, [params.slug])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-lg text-foreground">Loading quiz...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="text-4xl mb-4">❌</div>
          <p className="text-lg text-red-600 mb-4">{error}</p>
          <a href="/" className="text-primary hover:underline">
            Go back to home
          </a>
        </div>
      </div>
    )
  }

  return (
    <div
      dangerouslySetInnerHTML={{ __html: htmlContent }}
      style={{ width: "100%", height: "100vh", margin: 0, padding: 0 }}
    />
  )
}
