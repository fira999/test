import React from 'react'

export default function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl px-6 py-5 backdrop-blur-md bg-glass dark:bg-glassDark shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-400 hover:scale-105 hover:shadow-xl">
      {children}
    </div>
  )
}