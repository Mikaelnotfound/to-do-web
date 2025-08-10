import "./globals.css";

const metadata = {
  title: "To-do App",
  description: "A simple to-do application built with Next.js",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content={metadata.description} />
        <title>To-do App</title>
      </head>
      <body>
        { children }
      </body>
    </html>
  );
}