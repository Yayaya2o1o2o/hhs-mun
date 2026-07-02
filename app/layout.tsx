import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import './globals.css'

const Cursor = dynamic(() => import('../components/Cursor'), { ssr: false })

export const metadata: Metadata = {
  title: 'HHS MUN — Heritage High School Model United Nations',
  description: 'Displacement in the 21st Century: Rethinking Global Responsibility for Refugees and Immigrants. Heritage High School, Frisco ISD.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Cursor />
        {children}
      </body>
    </html>
  )
}
