"use client"

import { useState } from "react"
import SidebarSlider from "@/components/SidebarSlider"
import { GiHamburgerMenu } from "react-icons/gi"

export default function GlobalNavbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <>
      <button
        className="fixed top-4 left-4 z-50 p-2 text-gray-700 hover:text-gray-900"
        onClick={() => setIsSidebarOpen(true)}
      >
        <GiHamburgerMenu size={24} />
      </button>
      <a
  href="/"
  className="fixed top-4 left-16 z-50 p-2 text-sm text-zinc-700 hover:underline"
>
  Terug naar overzicht
</a>


      <SidebarSlider isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)}>
        <nav className="flex flex-col space-y-4 text-lg">
          <a href="/" className="hover:underline">Home</a>
          <a href="/artikel-1" className="hover:underline">Artikel 1</a>
          <a href="/artikel-2" className="hover:underline">Artikel 2</a>
          <a href="/artikel-3" className="hover:underline">Artikel 3</a>
        </nav>
      </SidebarSlider>
    </>
  )
}
