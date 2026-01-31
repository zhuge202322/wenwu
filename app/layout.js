import './globals.css'

export const metadata = {
  title: 'Heritage Gallery',
  description: '珍宝阁',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
