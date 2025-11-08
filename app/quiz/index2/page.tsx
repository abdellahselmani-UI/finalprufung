"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const quizSections = [
  {
    title: "Lesen Teil 1",
    items: [
      { id: 11, label: "Umwelt" },
      { id: 12, label: "Impfung" },
      { id: 16, label: "Kinderhandy" },
      { id: 17, label: "Drogen" },
      { id: 18, label: "Tanzkurs" },
      { id: 25, label: "Limonade" },
      { id: 26, label: "Grundschule" },
      { id: 27, label: "Insekten" },
      { id: 28, label: "Österreich" },
      { id: 39, label: "Jugend forscht" },
      { id: 40, label: "Sport ist Gesund" },
      { id: 41, label: "Inseln" },
      { id: 42, label: "In den Alpen" },
      { id: 143, label: "In den Alpen 2" },
      { id: 43, label: "Kartoffel" },
      { id: 59, label: "Bilder" },
      { id: 70, label: "Licht" },
      { id: 71, label: "Spielen" },
      { id: 72, label: "Programmieren" },
      { id: 73, label: "Trampoline" },
      { id: 74, label: "Benzin" },
      { id: 64, label: "Kaffee" },
      { id: 84, label: "Bonbons" },
      { id: 86, label: "Geld" },
      { id: 85, label: "Auf dem Weg" },
      { id: 98, label: "Schlafzug" },
      { id: 101, label: "Keine Zeit" },
      { id: 136, label: "Licht (NEUE)" },
    ],
  },
  {
    title: "Lesen Teil 2",
    items: [
      { id: 4, label: "Puppenmacher" },
      { id: 5, label: "Österreich" },
      { id: 6, label: "Parkuhren" },
      { id: 7, label: "Traumfrau" },
      { id: 13, label: "Kaufentscheidungen" },
      { id: 15, label: "Millionäre" },
      { id: 19, label: "Gehirn" },
      { id: 20, label: "Verpackungen" },
      { id: 21, label: "Kreditkarten" },
      { id: 22, label: "Krista die Kühe" },
      { id: 23, label: "Ernährung" },
      { id: 24, label: "Kaffee" },
      { id: 134, label: "Kaffee 2" },
      { id: 29, label: "Großraumbüros" },
      { id: 44, label: "Familie" },
      { id: 45, label: "Babys" },
      { id: 46, label: "Karneval von Unna" },
      { id: 47, label: "Mehrsprachige" },
      { id: 60, label: "Gesundes Essen" },
      { id: 61, label: "Dienstmädchen" },
      { id: 75, label: "Reitergruppe" },
      { id: 77, label: "Brigitte Vollmer" },
      { id: 79, label: "Nachtzug" },
      { id: 102, label: "Die ganze Welt" },
      { id: 123, label: "Kellner" },
      { id: 131, label: "Weniger Euro" },
    ],
  },
  {
    title: "Lesen Teil 3",
    items: [
      { id: 62, label: "Fernsehprogramm" },
      { id: 63, label: "Sport ist Gesund" },
      { id: 65, label: "Kellner" },
      { id: 66, label: "Schwägerin" },
      { id: 145, label: "Schwägerin(das)" },
      { id: 67, label: "Dokumentarfilm" },
      { id: 68, label: "Wein und Insekten" },
      { id: 69, label: "Grundschule" },
      { id: 141, label: "Kein Zeit" },
      { id: 76, label: "Kein Zeit 2" },
      { id: 78, label: "Sport" },
      { id: 80, label: "Gärten" },
      { id: 81, label: "Apotheker" },
      { id: 82, label: "Urlaub" },
      { id: 83, label: "Anwalt" },
      { id: 87, label: "Der Hund" },
      { id: 88, label: "Musik" },
      { id: 89, label: "Haushalt" },
      { id: 90, label: "Musikinstrumente" },
      { id: 108, label: "Schiffsreise" },
      { id: 109, label: "Ausflug" },
      { id: 110, label: "Schwägerin Gesund" },
      { id: 111, label: "Übersetzerin" },
      { id: 124, label: "Tierdokumentationen" },
      { id: 132, label: "Schlafzug" },
      { id: 140, label: "Bonbons" },
    ],
  },
  {
    title: "Sprachbausteine Teil 1",
    items: [
      { id: 30, label: "Herr Martini" },
      { id: 31, label: "Judith oder Lina" },
      { id: 32, label: "Igor" },
      { id: 33, label: "Maria" },
      { id: 34, label: "Ida" },
      { id: 35, label: "Andrea" },
      { id: 91, label: "Andrea 2" },
      { id: 36, label: "Autorinnen und Autoren" },
      { id: 37, label: "Geissler oder Dippold" },
      { id: 38, label: "Herr Dr. Dobromil" },
      { id: 92, label: "Frau Szabo" },
      { id: 144, label: "Frau Szabo 2" },
      { id: 93, label: "Corinna" },
      { id: 94, label: "Justus oder Juhannas" },
      { id: 95, label: "Justus oder Juhannas 2" },
      { id: 96, label: "Ferdinand, Phillip, Christopher" },
      { id: 97, label: "Liebe Paola" },
      { id: 100, label: "Liebe Julian" },
      { id: 103, label: "Liebe Lara" },
      { id: 105, label: "Lieber David" },
      { id: 106, label: "Liebe Maria, Lieber Timur" },
      { id: 114, label: "Liebe Vanessa" },
      { id: 115, label: "Frau Goronsksa" },
      { id: 118, label: "Liebe Karin" },
      { id: 119, label: "Liebe Jutta" },
      { id: 126, label: "Liebe Meike" },
      { id: 128, label: "Liebe Leon" },
      { id: 130, label: "Liebe Clara" },
      { id: 133, label: "Lieber Thomas" },
      { id: 135, label: "Dr. Moosberger" },
      { id: 137, label: "Lina & Florian" },
      { id: 138, label: "Liebe Agnieszka" },
      { id: 142, label: "Jens" },
    ],
  },
  {
    title: "Sprachbausteine Teil 2",
    items: [
      { id: 1, label: "Theater für Kinder und Jugendliche" },
      { id: 2, label: "Im Restaurant" },
      { id: 3, label: "Das Fahrrad: ernsthafte Konkurrenz fürs Auto?" },
      { id: 14, label: "Haustieren" },
      { id: 48, label: "Liebesgrüße aus der Kühltruhe" },
      { id: 49, label: "Braunbären" },
      { id: 50, label: "Ausbildung" },
      { id: 51, label: "Skipiste" },
      { id: 52, label: "Jugend diskutiert" },
      { id: 53, label: "Manipulierte Bilder" },
      { id: 54, label: "Haustieren" },
      { id: 55, label: "Schwarzarbeit" },
      { id: 56, label: "Handschrift" },
      { id: 57, label: "Schulweg" },
      { id: 58, label: "Höflichkeit" },
      { id: 99, label: "Obst und Gemüse" },
      { id: 104, label: "TV-Bilder" },
      { id: 107, label: "Freund des Menschen" },
      { id: 112, label: "BIO" },
      { id: 113, label: "Erfolg" },
      { id: 116, label: "Deutschland" },
      { id: 117, label: "Joggen" },
      { id: 120, label: "Maßgeschneidert" },
      { id: 121, label: "Der Hund" },
      { id: 122, label: "Online—Sprachkurse" },
      { id: 125, label: "Fische" },
      { id: 127, label: "Man(n) kocht selbst" },
      { id: 129, label: "Schönschrift" },
      { id: 139, label: "Kaffee und Kuchen" },
    ],
  },
  {
    title: "Hören",
    items: [
      { id: 8, label: "Teil 1" },
      { id: 9, label: "Teil 2" },
      { id: 10, label: "Teil 3" },
    ],
  },
]

export default function Index2Page() {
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
              Prüfung B2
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
