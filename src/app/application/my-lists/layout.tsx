import Header from "@/components/header"

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <title>To-do App</title>
      </head>
      <body>
        <Header />
        <main className="main">
          <section className="section">
            {children}
          </section>
        </main>
      </body>
    </html>
  );
}