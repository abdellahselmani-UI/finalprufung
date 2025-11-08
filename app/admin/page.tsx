"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface User {
  id: string
  name: string
  email: string
  joinedDate: string
}

interface Quiz {
  id: string
  title: string
  type: "fill-blank" | "true-false"
  questions: number
}

export default function AdminPage() {
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)
  const [activeTab, setActiveTab] = useState<"dashboard" | "quizzes" | "users" | "results">("dashboard")
  const [newQuiz, setNewQuiz] = useState("")
  const [quizzes, setQuizzes] = useState<Quiz[]>([
    { id: "1", title: "Fill in the Blanks", type: "fill-blank", questions: 5 },
    { id: "2", title: "True or False", type: "true-false", questions: 5 },
  ])
  const [users, setUsers] = useState<User[]>([
    { id: "1", name: "John Doe", email: "john@example.com", joinedDate: "2025-01-15" },
    { id: "2", name: "Jane Smith", email: "jane@example.com", joinedDate: "2025-01-20" },
  ])

  const [userName, setUserName] = useState("")
  const [deviceLimit, setDeviceLimit] = useState<number>(() => {
    if (typeof window === 'undefined') return 3
    return Number(localStorage.getItem('device_limit') || '3')
  })
  const [activityLog, setActivityLog] = useState<Array<{ts:number; type:string; msg:string}>>(() => {
    if (typeof window === 'undefined') return []
    try {
      return JSON.parse(localStorage.getItem('activity_log') || '[]')
    } catch {
      return []
    }
  })

  // Helper to persist activity
  const pushActivity = (type: string, msg: string) => {
    const entry = { ts: Date.now(), type, msg }
    setActivityLog(prev => {
      const next = [entry, ...prev].slice(0, 200)
      try { localStorage.setItem('activity_log', JSON.stringify(next)) } catch {}
      return next
    })
  }

  useEffect(() => {
    const user = sessionStorage.getItem("user")
    if (!user) {
      router.push("/login")
      return
    }
    // Get user data
    const userData = JSON.parse(user)
    const owner = Boolean(userData.isAdmin)
    setIsAdmin(owner)
    setUserName(`${userData.firstName || ''} ${userData.lastName || ''}`.trim())
    if (!owner) {
      // Not an admin — redirect to login (middleware should already protect, but add extra guard)
      router.push('/login')
      return
    }
  }, [router])

  if (!isAdmin) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10 flex items-center justify-center">
        <Card>
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/60 mb-4">Only administrators can access this page.</p>
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    )
  }

  const totalQuizzes = quizzes.length
  const totalUsers = users.length
  const totalResults = 42
  const avgScore = 78

  const handleAddQuiz = () => {
    if (newQuiz.trim()) {
      setQuizzes([
        ...quizzes,
        {
          id: String(quizzes.length + 1),
          title: newQuiz,
          type: "true-false",
          questions: 5,
        },
      ])
      setNewQuiz("")
      pushActivity('quiz:add', `Added quiz: ${newQuiz}`)
    }
  }

  const handleDeleteQuiz = (id: string) => {
    setQuizzes(quizzes.filter((q) => q.id !== id))
    pushActivity('quiz:delete', `Deleted quiz id ${id}`)
  }

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id))
    pushActivity('user:delete', `Deleted user id ${id}`)
  }

  const handleAddUser = (email: string, name: string) => {
    const id = String(users.length + 1)
    const [first, ...rest] = name.split(' ')
    const newUser: User = { id, name, email, joinedDate: new Date().toISOString().slice(0,10) }
    setUsers(prev => [newUser, ...prev])
    pushActivity('user:add', `Added user ${email}`)
  }

  const handleSetDeviceLimit = (value: number) => {
    setDeviceLimit(value)
    try { localStorage.setItem('device_limit', String(value)) } catch {}
    pushActivity('config:device_limit', `Set device limit to ${value}`)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold">⚙️</span>
            </div>
            <span className="font-bold text-lg">Admin Panel</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-foreground/70">Welcome, {userName}</span>
            <Link href="/">
              <Button variant="ghost">Back to Home</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="animate-fade-in border-border/40">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {totalQuizzes}
                </p>
                <p className="text-sm text-foreground/60">Total Quizzes</p>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in border-border/40" style={{ animationDelay: "0.1s" }}>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-2">
                  {totalUsers}
                </p>
                <p className="text-sm text-foreground/60">Active Users</p>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in border-border/40" style={{ animationDelay: "0.2s" }}>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-2">{totalResults}</p>
                <p className="text-sm text-foreground/60">Quiz Results</p>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-fade-in border-border/40" style={{ animationDelay: "0.3s" }}>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-accent mb-2">{avgScore}%</p>
                <p className="text-sm text-foreground/60">Average Score</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Admin Controls */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-border/40">
            <CardHeader>
              <CardTitle>Publish & Device Limit</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <label className="text-sm font-medium">Device limit per account</label>
                  <input
                    type="number"
                    value={deviceLimit}
                    min={1}
                    onChange={(e) => handleSetDeviceLimit(Number(e.target.value))}
                    className="ml-auto w-24 px-3 py-2 border rounded-md"
                  />
                </div>
                <p className="text-xs text-foreground/60">Users who exceed this limit will be blocked from new devices.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/40">
            <CardHeader>
              <CardTitle>Add User</CardTitle>
            </CardHeader>
            <CardContent>
              <AddUserForm onAdd={handleAddUser} />
            </CardContent>
          </Card>

          <Card className="border-border/40">
            <CardHeader>
              <CardTitle>Activity Log</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-48 overflow-auto text-sm">
                {activityLog.length === 0 && <p className="text-foreground/60">No activity yet.</p>}
                {activityLog.map((a, i) => (
                  <div key={i} className="p-2 border-b last:border-b-0">
                    <div className="text-xs text-foreground/60">{new Date(a.ts).toLocaleString()}</div>
                    <div className="text-sm">[{a.type}] {a.msg}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-border/40">
          {(["dashboard", "quizzes", "users", "results"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium capitalize border-b-2 transition-all ${
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-foreground/60 hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="animate-fade-in border-border/40">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="flex justify-between items-center p-3 bg-background rounded-lg">
                  <span className="text-foreground/70">Completion Rate</span>
                  <span className="font-bold text-primary">85%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background rounded-lg">
                  <span className="text-foreground/70">New Users This Week</span>
                  <span className="font-bold text-accent">12</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background rounded-lg">
                  <span className="text-foreground/70">Quiz Attempts</span>
                  <span className="font-bold text-primary">156</span>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-fade-in border-border/40">
              <CardHeader className="bg-gradient-to-r from-accent/10 to-primary/10">
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-3">
                <div className="text-sm text-foreground/70 p-3 bg-background rounded-lg">
                  <p className="font-medium">John Doe completed Quiz 1</p>
                  <p className="text-xs text-foreground/50 mt-1">2 hours ago</p>
                </div>
                <div className="text-sm text-foreground/70 p-3 bg-background rounded-lg">
                  <p className="font-medium">New user registered</p>
                  <p className="text-xs text-foreground/50 mt-1">4 hours ago</p>
                </div>
                <div className="text-sm text-foreground/70 p-3 bg-background rounded-lg">
                  <p className="font-medium">Quiz 2 updated</p>
                  <p className="text-xs text-foreground/50 mt-1">1 day ago</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Quizzes Tab */}
        {activeTab === "quizzes" && (
          <div className="space-y-6">
            <Card className="animate-fade-in border-border/40">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                <CardTitle>Add New Quiz</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newQuiz}
                    onChange={(e) => setNewQuiz(e.target.value)}
                    placeholder="Enter quiz title..."
                    className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:border-primary focus:outline-none"
                  />
                  <Button onClick={handleAddQuiz} className="bg-gradient-to-r from-primary to-accent hover:shadow-lg">
                    Add Quiz
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {quizzes.map((quiz) => (
                <Card key={quiz.id} className="animate-fade-in border-border/40 hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-lg text-foreground mb-1">{quiz.title}</h4>
                        <p className="text-sm text-foreground/60">
                          {quiz.questions} questions •{" "}
                          {quiz.type === "fill-blank" ? "Fill in the Blanks" : "True or False"}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteQuiz(quiz.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-4">
            {users.map((user) => (
              <Card key={user.id} className="animate-fade-in border-border/40 hover:shadow-lg transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-lg text-foreground mb-1">{user.name}</h4>
                      <p className="text-sm text-foreground/60">
                        {user.email} • Joined {user.joinedDate}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Results Tab */}
        {activeTab === "results" && (
          <Card className="animate-fade-in border-border/40">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
              <CardTitle>Quiz Results</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border/40">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">User</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Quiz</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Score</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...Array(5)].map((_, i) => (
                      <tr key={i} className="border-b border-border/40 hover:bg-background/50 transition">
                        <td className="py-3 px-4 text-foreground">Student {i + 1}</td>
                        <td className="py-3 px-4 text-foreground/70">Quiz {(i % 2) + 1}</td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                            {80 + i}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-foreground/60">2025-01-{20 + i}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  )
}

// Small AddUserForm component (kept in same file for simplicity)
function AddUserForm({ onAdd }: { onAdd: (email: string, name: string) => void }) {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")

  return (
    <div className="space-y-2">
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-3 py-2 border rounded-md"
      />
      <input
        placeholder="Full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-3 py-2 border rounded-md"
      />
      <div className="flex justify-end">
        <Button onClick={() => { if (email && name) { onAdd(email, name); setEmail(''); setName('') } }}>
          Add User
        </Button>
      </div>
    </div>
  )
}
