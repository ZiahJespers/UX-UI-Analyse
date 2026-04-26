import "./globals.css"
import GlobalNavbar from "@/components/GlobalNavbar"
import Footer from "@/components/Footer/Footer"

export const metadata = {
  title: "UX/UI Analyse – De Standaard",
  description: "Herwerking van drie artikels in krantstijl.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="bg-zinc-50 text-zinc-900 antialiased">
        <GlobalNavbar />
        <main className="max-w-3xl mx-auto px-6 py-12 md:py-16 leading-relaxed">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
