import React from 'react'

export default function GradientBg({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#111827] via-[#374151] to-[#1f2937] dark:from-[#060C1E] dark:via-[#142036] dark:to-[#0C1A29] relative">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-lg z-0 pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </div>
  )
}