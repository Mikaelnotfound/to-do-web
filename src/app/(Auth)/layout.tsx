import LoginButton from "@/components/login-button";
import Image from "next/image";
import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="container bg-white min-h-screen text-gray-900">
      <header className="header mb-8">
        <Link href={'/'} className="text-3xl font-bold">To-do Web</Link>
        <LoginButton />
      </header>
      <main className="main">
        <section className="section">
          <div className="flex items-center justify-center flex-col md:flex-row min-h-screen p-5 gap-4">
            <Image src="/login.svg" alt="Login image" width={500} height={500} className="mb-4 hidden md:block" />
            <div className="w-full md:w-[350px] min-h-auto md:min-h-[400px] flex items-center justify-center">
              {children}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}