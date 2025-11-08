"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function Quiz1() {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState<Record<string, boolean>>({})

  const correctAnswers: Record<string, string> = {
    blank1: "der",
    blank2: "jeden",
    blank3: "die",
    blank4: "während",
    blank5: "die",
  }

  const quizText = `Teil 3 Sprachbausteine

Die deutsche Sprache hat viele Besonderheiten. Im Rahmen ___1___ Deutschunterrichts lernen Schüler die Grundlagen. Jeden Tag können Sie ___2___ Abend ein Feuerwerk betrachten. ___3___ Domorganisten spielen bei vielen Festivals. ___4___ des Musikfestivals ist die U-Bahn gebührenfrei. Sie haben ___5___ richtige Nummer gewählt.`

  const wordBank = ["der", "jeden", "die", "während", "die"]

  const handleAnswer = (blankId: string, word: string) => {
    setAnswers((prev) => ({
      ...prev,
      [blankId]: word,
    }))
  }

  const handleSubmit = () => {
    const newResults: Record<string, boolean> = {}
    Object.keys(correctAnswers).forEach((key) => {
      newResults[key] = answers[key] === correctAnswers[key]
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
          <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border/40">
            <CardTitle className="text-3xl">Fill in the Blanks Exercise</CardTitle>
            <p className="text-sm text-foreground/60 mt-2">
              Teil 3 Sprachbausteine - Complete the text by filling in the correct words
            </p>
          </CardHeader>
          <CardContent className="p-8">
            {/* Quiz Text */}
            <div className="mb-12 p-8 bg-card rounded-xl border border-border/40 min-h-96">
              <p className="text-lg leading-relaxed whitespace-pre-wrap text-foreground/80">
                {quizText.split(/___\d___/).map((part, idx) => (
                  <span key={idx}>
                    {part}
                    {idx < 5 && (
                      <button
                        key={`blank${idx + 1}`}
                        onClick={() => {
                          if (submitted) return
                          const blankId = `blank${idx + 1}`
                          handleAnswer(blankId, "")
                        }}
                        className={`mx-1 px-3 py-1 rounded-md font-semibold transition-all ${
                          submitted
                            ? results[`blank${idx + 1}`]
                              ? "bg-green-100 text-green-700 border border-green-300"
                              : "bg-red-100 text-red-700 border border-red-300"
                            : answers[`blank${idx + 1}`]
                              ? "bg-primary text-white"
                              : "bg-input border border-border cursor-pointer hover:border-primary/50"
                        }`}
                      >
                        {answers[`blank${idx + 1}`] || `[${idx + 1}]`}
                      </button>
                    )}
                  </span>
                ))}
              </p>
            </div>

            {/* Word Bank */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-4 text-foreground">Word Bank</h4>
              <div className="flex flex-wrap gap-3">
                {wordBank.map((word) => (
                  <button
                    key={word}
                    onClick={() => {
                      for (let i = 1; i <= 5; i++) {
                        if (!answers[`blank${i}`]) {
                          handleAnswer(`blank${i}`, word)
                          return
                        }
                      }
                    }}
                    disabled={submitted}
                    className="px-4 py-2 bg-gradient-to-r from-primary/20 to-accent/20 hover:from-primary hover:to-accent text-foreground hover:text-white rounded-lg border border-primary/30 transition-all font-medium disabled:opacity-50"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            {submitted && (
              <div className="mb-8 p-6 bg-card border border-border/40 rounded-xl">
                <div className="text-center mb-4">
                  <p className="text-3xl font-bold text-primary mb-2">
                    {correctCount}/{Object.keys(correctAnswers).length}
                  </p>
                  <p className="text-foreground/60">Correct Answers</p>
                </div>
                <div className="space-y-2">
                  {Object.entries(correctAnswers).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                      <span className="font-medium">Question {key.replace("blank", "")}</span>
                      <div className="flex gap-4">
                        <span className={results[key] ? "text-green-600" : "text-red-600"}>
                          Your answer: <strong>{answers[key] || "No answer"}</strong>
                        </span>
                        {!results[key] && (
                          <span className="text-foreground/60">
                            Correct: <strong>{value}</strong>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              {!submitted ? (
                <Button
                  onClick={handleSubmit}
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:shadow-lg"
                  disabled={Object.keys(answers).length < 5}
                >
                  Check Answers
                </Button>
              ) : (
                <>
                  <Button onClick={handleReset} size="lg" variant="outline">
                    Try Again
                  </Button>
                  <Link href="/quiz/2">
                    <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:shadow-lg">
                      Next Quiz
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
