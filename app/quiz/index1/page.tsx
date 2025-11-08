"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const quizSections = [
  {
    title: "Lesen Teil 1",
    items: [
      { id: 204, label: "PETRA/JENNIFER" },
      { id: 206, label: "EVA/IRIS" },
      { id: 215, label: "SOPHIE/ANDREAS2" },
      { id: 219, label: "NADJA/CLAUDIA" },
      { id: 221, label: "NICOLE" },
      { id: 223, label: "ANDREAS" },
      { id: 226, label: "ANNIKA1" },
      { id: 227, label: "ANNIKA2/SONJA\nCORINA" },
      { id: 228, label: "CAROLINA/ALICIA" },
      { id: 230, label: "VERA" },
      { id: 232, label: "THOMAS" },
      { id: 234, label: "TAMARA/JAKOB\nPAUL" },
      { id: 235, label: "JAN" },
      { id: 237, label: "VIKTOR" },
      { id: 240, label: "ALEX & CORA" },
      { id: 242, label: "RITA" },
      { id: 244, label: "MIROSLAV" },
      { id: 246, label: "KARLA" },
      { id: 247, label: "MORITZ" },
    ],
  },
  {
    title: "Lesen Teil 2",
    items: [
      { id: 205, label: "Petra & ALICIA" },
      { id: 207, label: "EVA1" },
      { id: 208, label: "IRIS" },
      { id: 216, label: "SOPHIE" },
      { id: 220, label: "NADJA & CLAUDIA" },
      { id: 222, label: "NICOLE" },
      { id: 224, label: "ANDREAS" },
      { id: 225, label: "ANDREAS2 & CORINA\nANNIKA(1&2)" },
      { id: 229, label: "CAROLINA/VERA" },
      { id: 231, label: "JENNIFER & TAMARA\nJAKOB/PAUL" },
      { id: 233, label: "THOMAS" },
      { id: 236, label: "JAN" },
      { id: 238, label: "VIKTOR" },
      { id: 239, label: "SONJA" },
      { id: 241, label: "ALEX & CORA" },
      { id: 243, label: "RITA" },
      { id: 245, label: "MIROSLAV & KARLA" },
      { id: 248, label: "MORITZ" },
      { id: 249, label: "MARA" },
    ],
  },
  {
    title: "Lesen Teil 3",
    items: [
      { id: 201, label: "Petra" },
      { id: 203, label: "EVA1" },
      { id: 202, label: "IRIS" },
      { id: 217, label: "SOPHIE" },
      { id: 218, label: "NADJA & CLAUDIA" },
      { id: 286, label: "ANDREAS1" },
      { id: 287, label: "ANDREAS2" },
      { id: 288, label: "CAROLINA" },
    ],
  },
  {
    title: "Sprachbausteine Teil 1",
    items: [
      { id: 209, label: "PETRA/NADJA2\nCLAUDIA" },
      { id: 211, label: "EVA" },
      { id: 213, label: "IRIS" },
      { id: 250, label: "SOPHIE" },
      { id: 251, label: "NICOLE" },
      { id: 254, label: "ANDREAS" },
      { id: 257, label: "ANDREAS2/VIKTOR\nSONJA" },
      { id: 259, label: "ANNIKA1" },
      { id: 261, label: "ANNIKA2/JAN\nCORINA" },
      { id: 262, label: "CAROLINA/RITA" },
      { id: 264, label: "VERA/PAUL" },
      { id: 266, label: "THOMAS/ANNA" },
      { id: 268, label: "JENNIFER" },
      { id: 269, label: "TAMARA/JAKOB" },
      { id: 273, label: "ALEX & CORA" },
      { id: 278, label: "MIROSLAV" },
      { id: 280, label: "KARLA" },
      { id: 282, label: "MORITZ" },
      { id: 283, label: "ALICIA" },
    ],
  },
  {
    title: "Sprachbausteine Teil 2",
    items: [
      { id: 210, label: "PETRA/ALICIA" },
      { id: 212, label: "EVA" },
      { id: 214, label: "IRIS" },
      { id: 253, label: "SOPHIE" },
      { id: 252, label: "NICOLE" },
      { id: 255, label: "NADJA/CLAUDIA" },
      { id: 256, label: "ANDREAS" },
      { id: 258, label: "ANDREAS2/JAN" },
      { id: 260, label: "ANNIKA1&2" },
      { id: 263, label: "CAROLINA/CORINA" },
      { id: 265, label: "VERA" },
      { id: 267, label: "THOMAS/ANNA\nJENNIFER" },
      { id: 270, label: "TAMARA/JAKOB\nSONJA" },
      { id: 272, label: "VIKTOR" },
      { id: 274, label: "ALEX & CORA" },
      { id: 276, label: "PAUL" },
      { id: 277, label: "RITA" },
      { id: 279, label: "MIROSLAV" },
      { id: 281, label: "KARLA/MORITZ" },
      { id: 284, label: "JAKOB2" },
    ],
  },
  {
    title: "Hören",
    items: [
      { id: 271, label: "Teil 1" },
      { id: 285, label: "Teil 2" },
      { id: 275, label: "Teil 3" },
    ],
  },
]

export default function Index1Page() {
  const router = useRouter()

  useEffect(() => {
    const user = sessionStorage.getItem('user')
    if (!user) {
      router.push('/login')
    }
  }, [router])

  const [lastActivity, setLastActivity] = useState(Date.now())
  const [showWarning, setShowWarning] = useState(false)
  const [countdown, setCountdown] = useState(30)

  const handleActivity = () => {
    setLastActivity(Date.now())
    setShowWarning(false)
    setCountdown(30)
  }

  return (
    <main
      className="min-h-screen bg-background"
      onMouseMove={handleActivity}
      onKeyDown={handleActivity}
      onClick={handleActivity}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Prüfung B1
            </h1>
            <p className="text-sm text-foreground/60">Exam Quiz Platform</p>
          </div>
          <div className="flex gap-3">
            <Link href="/">
              <Button variant="outline">Homepage</Button>
            </Link>
            <Link href="/logout">
              <Button className="bg-gradient-to-r from-accent to-orange-500 hover:shadow-lg">Abmelden</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Warning Message */}
      {showWarning && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40 bg-gradient-to-r from-accent to-orange-500 text-white px-6 py-3 rounded-lg shadow-lg font-bold animate-pulse">
          Inactivity Warning: Logging out in {countdown} seconds
        </div>
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="space-y-12">
          {quizSections.map((section, idx) => (
            <section key={idx} className="animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="mb-8 pb-4 border-b-2 border-gradient-to-r from-primary to-accent">
                <h2 className="text-3xl font-bold text-foreground">{section.title}</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {section.items.map((item) => (
                  <a
                    key={item.id}
                    href={`/QUIZ/${item.id}.html`}
                    className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 hover:from-primary hover:to-accent hover:text-white border border-primary/20 rounded-lg font-semibold text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg whitespace-pre-line"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease forwards;
        }
      `}</style>
    </main>
  )
}
