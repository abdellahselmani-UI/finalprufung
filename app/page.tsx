import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function Home() {
  const quizzes = [
    {
      title: "B1 Prüfung",
      description: "Complete B1 exam preparation with all sections",
      href: "/quiz/index1",
      icon: "🎯",
      color: "from-blue-500 to-primary",
      level: "Intermediate",
    },
    {
      title: "B2 Prüfung",
      description: "Advanced B2 exam challenges and practice",
      href: "/quiz/index2",
      icon: "🚀",
      color: "from-purple-500 to-accent",
      level: "Advanced",
    },
    {
      title: "Fill in the Blanks",
      description: "Master vocabulary with Sprachbausteine exercises",
      href: "/quiz/1",
      icon: "📝",
      color: "from-primary to-orange-500",
      level: "Practice",
    },
    {
      title: "True or False",
      description: "Test comprehension with true/false questions",
      href: "/quiz/2",
      icon: "✓",
      color: "from-accent to-pink-500",
      level: "Practice",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-lg">EL</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              EduLearn
            </h1>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/login" className="text-foreground/70 hover:text-foreground transition">
              Login
            </Link>
            <Link href="/admin" className="text-foreground/70 hover:text-foreground transition">
              Admin
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24 animate-fade-in">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Master German Language{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                With Expert Practice
              </span>
            </h2>
            <p className="text-lg text-foreground/70 mb-8 text-balance">
              Prepare for B1 and B2 exams with comprehensive practice materials, fill-in-the-blanks exercises, and
              comprehension tests.
            </p>
            <div className="flex gap-4">
              <Link href="/quiz/index1">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:shadow-lg">
                  Start with B1
                </Button>
              </Link>
              <Link href="#quizzes">
                <Button size="lg" variant="outline">
                  View All Quizzes
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📚</div>
                <p className="text-xl font-semibold text-foreground">Interactive Learning</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="quizzes" className="max-w-7xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold mb-4 text-center">Choose Your Learning Path</h3>
        <p className="text-foreground/60 text-center mb-12 max-w-2xl mx-auto">
          Select between comprehensive exam preparations (B1 & B2) or focused practice exercises (Fill in the Blanks &
          True or False)
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {quizzes.map((quiz, idx) => (
            <Link key={idx} href={quiz.href}>
              <Card className="hover:shadow-xl transition-all cursor-pointer hover:scale-105 group h-full border-border/40">
                <CardHeader className={`bg-gradient-to-br ${quiz.color} bg-opacity-10 border-b border-border/40`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-4xl">{quiz.icon}</div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-background text-foreground/70">
                      {quiz.level}
                    </span>
                  </div>
                  <CardTitle className="text-2xl group-hover:text-primary transition">{quiz.title}</CardTitle>
                  <CardDescription className="text-base">{quiz.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground/60">Click to begin</span>
                    <span className="text-xl group-hover:translate-x-1 transition">→</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 mt-8">
        <h3 className="text-3xl font-bold mb-12 text-center">Why Choose EduLearn?</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Comprehensive", desc: "Complete B1 and B2 exam coverage", icon: "✓" },
            { title: "Interactive", desc: "Engaging practice with instant feedback", icon: "⚡" },
            { title: "Professional", desc: "Designed by language experts", icon: "🎓" },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-card border border-border/40 text-center hover:shadow-lg transition-all"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h4 className="font-semibold text-lg mb-2 text-foreground">{feature.title}</h4>
              <p className="text-foreground/60 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-24 py-8 bg-foreground/5">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-foreground/60">
          <p>EduLearn © 2025 - Interactive Learning Platform for German Language Learners</p>
        </div>
      </footer>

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
