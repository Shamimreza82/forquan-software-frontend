import './globals.css'

export default function Layout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ colorScheme: 'light' }}>
      <head>
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/static/favicons/favicon.ico"
        />
        <link rel="manifest" href="/static/favicons/manifest.json" />
      </head>
      <body>{props.children}</body>
    </html>
  )
}
