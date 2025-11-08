"use client"

import Link from "next/link"
import { Shield } from "lucide-react"

export default function Navigation() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Shield className="w-6 h-6 text-red-600" />
            <span className="font-bold text-lg text-gray-900">German Quiz</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link 
              href="/quiz" 
              className="text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Practice Tests
            </Link>
            <Link 
              href="/login" 
              className="bg-red-600 text-white hover:bg-red-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}