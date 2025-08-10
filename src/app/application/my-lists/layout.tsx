import Header from "@/components/header"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="main">
        <section className="section">
          {children}
        </section>
      </main>
    </>
  );
}