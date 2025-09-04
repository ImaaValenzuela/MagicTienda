"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [isHovered, setIsHovered] = useState(false)
  const router = useRouter()

  const handleLogoClick = () => {
    router.push("/catalog")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background flex items-center justify-center p-2 sm:p-4">
      <div className="text-center space-y-4 sm:space-y-6 lg:space-y-8 w-full max-w-4xl">
        {/* Logo Container */}
        <div className="relative">
          <div
            className={`
              relative cursor-pointer transition-all duration-500 ease-out
              ${isHovered ? "logo-glow scale-105 sm:scale-110" : "scale-100"}
              floating-sneaker
            `}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleLogoClick}
          >
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 mx-auto flex items-center justify-center">
              <img
                src="/magic-sneaker-logo.png"
                alt="Magic Tienda Logo"
                className="w-full h-full object-contain filter drop-shadow-2xl"
              />
            </div>

            {isHovered && <div className="absolute inset-0 bg-white/10 rounded-lg animate-pulse" />}
          </div>
        </div>

        {/* Title and Description */}
        <div className="space-y-2 sm:space-y-3 lg:space-y-4 px-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-foreground text-balance graffiti-text">
            Magic Tienda
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-xs sm:max-w-md mx-auto text-pretty leading-relaxed">
            Descubre la magia en cada paso. Explora nuestra colección exclusiva de zapatillas.
          </p>
        </div>

        {/* Call to Action */}
        <div className="space-y-3 sm:space-y-4 px-4">
          <Button
            onClick={handleLogoClick}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-105 w-full sm:w-auto min-h-[48px]"
          >
            Ver Catálogo
          </Button>
          <p className="text-xs sm:text-sm text-muted-foreground px-2">
            Haz clic en el logo o en el botón para explorar
          </p>
        </div>
      </div>

      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-16 sm:w-24 lg:w-32 h-16 sm:h-24 lg:h-32 bg-black/5 rounded-full blur-xl" />
        <div className="absolute bottom-1/4 right-1/4 w-24 sm:w-32 lg:w-48 h-24 sm:h-32 lg:h-48 bg-gray-500/5 rounded-full blur-xl" />
        <div className="absolute top-3/4 left-1/2 w-12 sm:w-16 lg:w-24 h-12 sm:h-16 lg:h-24 bg-black/5 rounded-full blur-xl" />
      </div>
    </div>
  )
}
