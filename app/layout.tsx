import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Developer Burnout Predictor — Predict Team Burnout from Git Activity',
  description: 'Analyze git commits, PR patterns, and code quality to predict developer burnout risk. Built for engineering managers and CTOs.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="715d5df0-cb40-453d-b47f-41e308297912"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
