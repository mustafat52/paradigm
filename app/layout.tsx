import './globals.css'

export const metadata = {
  title: 'Paradigm',
  description: 'Architecture | Interior | Engineering'
}

export default function RootLayout({ children }:{children:React.ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
