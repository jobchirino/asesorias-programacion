import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Job - Tutoria y Asesoría en Programación',
  description: 'Salva tu semestre con clases personalizadas de programación. JavaScript, PHP, Python, HTML y CSS.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="dark">
      <body className="bg-slate-950 antialiased">{children}</body>
    </html>
  )
}
