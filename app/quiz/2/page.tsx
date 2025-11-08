"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

interface Question {
  id: string
  text: string
  correct: "richtig" | "falsch"
}

export default function Quiz2() {
  const [answers, setAnswers] = useState<Record<string, "richtig" | "falsch">>({})
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState<Record<string, boolean>>({})

  const questions: Question[] = [
    { id: "q1", text: "Die Demonstration findet in Frankfurt vor der Alten Oper statt.", correct: "richtig" },
    { id: "q2", text: "In der kommenden Saison wird eine Symphonie von Mahler aufgeführt.", correct: "richtig" },
    {
      id: "q3",
      text: "Sie können im Internet prüfen, ob Ihre aktuelle Bestellung schon unterwegs ist.",
      correct: "richtig",
    },
    { id: "q4", text: "Man kann für die Nacht Veranstaltung noch Karten im Internet kaufen.", correct: "falsch" },
    { id: "q5", text: "Die Teilnahme an der Party im Burghof kostet nichts.", correct: "richtig" },
  ]

  const handleAnswer = (qId: string, answer: "richtig" | "falsch") => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: answer,
    }))
  }

  const handleSubmit = () => {
    const newResults: Record<string, boolean> = {}
    questions.forEach((q) => {
      newResults[q.id] = answers[q.id] === q.correct
    })
    setResults(newResults)
    setSubmitted(true)
  }

  const handleReset = () => {
    setAnswers({})
    setSubmitted(false)
    setResults({})
  }

  const correctCount = submitted ? Object.values(results).filter((r) => r).length : 0

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-sm">EL</span>
            </div>
            <span className="font-bold text-foreground">EduLearn</span>
          </Link>
          <Link href="/">
            <Button variant="ghost">Back to Home</Button>
          </Link>
        </div>
      </header>

      {/* Quiz Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Card className="animate-fade-in">
          <CardHeader className="bg-gradient-to-r from-accent/10 to-primary/10 border-b border-border/40">
            <CardTitle className="text-3xl">True or False Exercise</CardTitle>
            <p className="text-sm text-foreground/60 mt-2">
              Select Richtig (True) or Falsch (False) for each statement
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6">
              {questions.map((q, idx) => (
                <div key={q.id} className="p-6 bg-card border border-border/40 rounded-xl">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-primary mb-2">Frage {idx + 1}</p>
                      <p className="text-lg text-foreground">{q.text}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 mb-4">
                    <button
                      onClick={() => handleAnswer(q.id, "richtig")}
                      disabled={submitted}
                      className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all border-2 ${
                        answers[q.id] === "richtig"
                          ? submitted
                            ? results[q.id]
                              ? "border-green-500 bg-green-50 text-green-700"
                              : "border-red-500 bg-red-50 text-red-700"
                            : "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background hover:border-primary/50"
                      } disabled:opacity-50`}
                    >
                      Richtig
                    </button>
                    <button
                      onClick={() => handleAnswer(q.id, "falsch")}
                      disabled={submitted}
                      className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all border-2 ${
                        answers[q.id] === "falsch"
                          ? submitted
                            ? results[q.id]
                              ? "border-green-500 bg-green-50 text-green-700"
                              : "border-red-500 bg-red-50 text-red-700"
                            : "border-accent bg-accent/10 text-accent"
                          : "border-border bg-background hover:border-accent/50"
                      } disabled:opacity-50`}
                    >
                      Falsch
                    </button>
                  </div>

                  {submitted && (
                    <div
                      className={`text-sm p-2 rounded text-center ${results[q.id] ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                    >
                      {results[q.id] ? "✓ Korrekt" : "✗ Falsch - Korrekt: " + q.correct}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Results Summary */}
            {submitted && (
              <div className="mt-8 p-6 bg-card border border-border/40 rounded-xl">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary mb-2">
                    {correctCount}/{questions.length}
                  </p>
                  <p className="text-foreground/60">Correct Answers</p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              {!submitted ? (
                <Button
                  onClick={handleSubmit}
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:shadow-lg flex-1"
                  disabled={Object.keys(answers).length < questions.length}
                >
                  Check Answers
                </Button>
              ) : (
                <>
                  <Button onClick={handleReset} size="lg" variant="outline" className="flex-1 bg-transparent">
                    Try Again
                  </Button>
                  <Link href="/" className="flex-1">
                    <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:shadow-lg w-full">
                      Back to Home
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
