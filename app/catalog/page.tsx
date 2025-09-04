"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ExternalLink, X, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { useRouter } from "next/navigation"

const sneakers = [
  {
    id: 1,
    name: "Air Magic Urban",
    price: "$150",
    image: "/modern-urban-sneaker-white-and-black.png",
    images: [
      "/modern-urban-sneaker-white-and-black.png",
      "/street-running-sneaker-colorful-design.png",
      "/classic-sneaker-minimalist-design.png",
    ],
    category: "Urban",
    sizes: ["38", "39", "40", "41", "42", "43"],
    rating: 4.5,
  },
  {
    id: 2,
    name: "Street Runner Pro",
    price: "$180",
    image: "/street-running-sneaker-colorful-design.png",
    images: [
      "/street-running-sneaker-colorful-design.png",
      "/boost-sneaker-urban-style.png",
      "/sport-sneaker-dynamic-design.png",
    ],
    category: "Running",
    sizes: ["37", "38", "39", "40", "41", "42"],
    rating: 4.8,
  },
  {
    id: 3,
    name: "Magic Classic",
    price: "$120",
    image: "/classic-sneaker-minimalist-design.png",
    images: [
      "/classic-sneaker-minimalist-design.png",
      "/modern-urban-sneaker-white-and-black.png",
      "/legendary-street-sneaker-premium.png",
    ],
    category: "Classic",
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    rating: 4.2,
  },
  {
    id: 4,
    name: "Urban Boost",
    price: "$200",
    image: "/boost-sneaker-urban-style.png",
    images: [
      "/boost-sneaker-urban-style.png",
      "/sport-sneaker-dynamic-design.png",
      "/street-running-sneaker-colorful-design.png",
    ],
    category: "Urban",
    sizes: ["39", "40", "41", "42", "43"],
    rating: 4.7,
  },
  {
    id: 5,
    name: "Magic Sport",
    price: "$160",
    image: "/sport-sneaker-dynamic-design.png",
    images: [
      "/sport-sneaker-dynamic-design.png",
      "/legendary-street-sneaker-premium.png",
      "/modern-urban-sneaker-white-and-black.png",
    ],
    category: "Sport",
    sizes: ["38", "39", "40", "41", "42"],
    rating: 4.4,
  },
  {
    id: 6,
    name: "Street Legend",
    price: "$190",
    image: "/legendary-street-sneaker-premium.png",
    images: [
      "/legendary-street-sneaker-premium.png",
      "/classic-sneaker-minimalist-design.png",
      "/boost-sneaker-urban-style.png",
    ],
    category: "Premium",
    sizes: ["37", "38", "39", "40", "41", "42", "43"],
    rating: 4.9,
  },
]

// Componente de valoración con estrellas
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-1 mb-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
        />
      ))}
      <span className="text-sm text-muted-foreground ml-1">({rating}/5)</span>
    </div>
  )
}

const ProductPreviewModal = ({
  sneaker,
  isOpen,
  onClose,
}: {
  sneaker: (typeof sneakers)[0] | null
  isOpen: boolean
  onClose: () => void
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0)
    }
  }, [isOpen, sneaker])

  if (!isOpen || !sneaker) return null

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % sneaker.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + sneaker.images.length) % sneaker.images.length)
  }

  const handleWhatsAppOrder = () => {
    const message = `Hola! Me interesa la zapatilla: ${sneaker.name}. ¿Podrías darme más información?`
    const whatsappUrl = `https://wa.me/5491124811468?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        <div className="relative">
          {/* Close button */}
          <Button
            onClick={onClose}
            variant="ghost"
            size="sm"
            className="absolute top-2 sm:top-4 right-2 sm:right-4 z-10 bg-white hover:bg-gray-100 rounded-full p-3 sm:p-2 shadow-lg min-h-[44px] min-w-[44px]"
          >
            <X className="w-4 h-4 text-black" />
          </Button>

          {/* Image carousel */}
          <div className="relative">
            <img
              src={sneaker.images[currentImageIndex] || "/placeholder.svg"}
              alt={`${sneaker.name} - Imagen ${currentImageIndex + 1}`}
              className="w-full h-48 sm:h-64 lg:h-80 object-cover rounded-t-lg"
            />

            {/* Navigation arrows */}
            {sneaker.images.length > 1 && (
              <>
                <Button
                  onClick={prevImage}
                  variant="ghost"
                  size="sm"
                  className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 rounded-full p-3 sm:p-2 shadow-lg min-h-[44px] min-w-[44px]"
                >
                  <ChevronLeft className="w-4 h-4 text-black" />
                </Button>
                <Button
                  onClick={nextImage}
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 rounded-full p-3 sm:p-2 shadow-lg min-h-[44px] min-w-[44px]"
                >
                  <ChevronRight className="w-4 h-4 text-black" />
                </Button>
              </>
            )}

            {/* Image indicators */}
            {sneaker.images.length > 1 && (
              <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {sneaker.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 sm:w-2 sm:h-2 rounded-full transition-all min-h-[24px] min-w-[24px] sm:min-h-[8px] sm:min-w-[8px] ${
                      index === currentImageIndex ? "bg-white" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Product details */}
          <div className="p-4 sm:p-6">
            <div className="flex items-start justify-between mb-4 gap-2">
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-black mb-2 truncate">{sneaker.name}</h2>
                <StarRating rating={sneaker.rating} />
              </div>
              <Badge className="bg-black text-white flex-shrink-0">{sneaker.category}</Badge>
            </div>

            <p className="text-2xl sm:text-3xl font-bold text-black mb-4">{sneaker.price}</p>

            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-2">Tallas disponibles:</p>
              <div className="grid grid-cols-4 sm:flex sm:flex-wrap gap-2">
                {sneaker.sizes.map((size) => (
                  <Badge key={size} variant="outline" className="text-sm justify-center">
                    {size}
                  </Badge>
                ))}
              </div>
            </div>

            <Button
              onClick={handleWhatsAppOrder}
              className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-4 sm:py-3 transition-all duration-200 min-h-[48px]"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Comprar por WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

const GraffitiParticles = () => {
  const [particles, setParticles] = useState<
    Array<{
      id: number
      x: number
      y: number
      size: number
      rotation: number
      animationDelay: number
      shape: string
    }>
  >([])

  useEffect(() => {
    const shapes = ["●", "◆", "★", "▲", "■", "✦", "◇", "▼"]
    const newParticles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      rotation: Math.random() * 360,
      animationDelay: Math.random() * 10,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-5 z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute text-black animate-float-slow"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            fontSize: `${particle.size}px`,
            transform: `rotate(${particle.rotation}deg)`,
            animationDelay: `${particle.animationDelay}s`,
          }}
        >
          {particle.shape}
        </div>
      ))}
    </div>
  )
}

export default function CatalogPage() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState<"envio" | "promo">("envio")
  const [selectedSneaker, setSelectedSneaker] = useState<(typeof sneakers)[0] | null>(null)
  const [showProductPreview, setShowProductPreview] = useState(false)

  const categories = ["All", "Urban", "Running", "Classic", "Sport", "Premium"]

  useEffect(() => {
    const timer = setTimeout(() => {
      const randomModal = Math.random() < 0.5 ? "envio" : "promo"
      setModalType(randomModal)
      setShowModal(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const filteredSneakers =
    selectedCategory === "All" ? sneakers : sneakers.filter((sneaker) => sneaker.category === selectedCategory)

  const handleWhatsAppOrder = (sneakerName: string) => {
    const message = `Hola! Me interesa la zapatilla: ${sneakerName}. ¿Podrías darme más información?`
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const handleImageClick = (sneaker: (typeof sneakers)[0]) => {
    setSelectedSneaker(sneaker)
    setShowProductPreview(true)
  }

  const closeModal = () => {
    setShowModal(false)
  }

  const closeProductPreview = () => {
    setShowProductPreview(false)
    setSelectedSneaker(null)
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 relative">
        <div className="container mx-auto px-2 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => router.push("/")}
              className="flex items-center gap-2 min-h-[44px] px-2 sm:px-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Volver</span>
            </Button>
            <h1 className="text-lg sm:text-2xl font-bold text-foreground graffiti-text">Magic Tienda</h1>
            <div className="w-12 sm:w-20" />
          </div>
        </div>
      </header>

      <ProductPreviewModal sneaker={selectedSneaker} isOpen={showProductPreview} onClose={closeProductPreview} />

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="relative max-w-sm sm:max-w-md w-full">
            <Button
              onClick={closeModal}
              variant="ghost"
              size="sm"
              className="absolute -top-2 -right-2 z-10 bg-white hover:bg-gray-100 rounded-full p-3 sm:p-2 shadow-lg min-h-[44px] min-w-[44px]"
            >
              <X className="w-4 h-4 text-black" />
            </Button>
            <div className="bg-white rounded-lg overflow-hidden shadow-2xl">
              <img
                src={modalType === "envio" ? "/envio-gratis-modal.png" : "/promo-modal.png"}
                alt={modalType === "envio" ? "Envío Gratis" : "Promoción Especial"}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-6 lg:py-8 relative z-10">
        {/* Category Filter */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-foreground">Categorías</h2>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="transition-all duration-200 min-h-[44px] text-sm sm:text-base"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Sneakers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredSneakers.map((sneaker) => (
            <Card
              key={sneaker.id}
              className="group hover:shadow-lg transition-all duration-300 hover:scale-105 bg-card border-border"
            >
              <CardContent className="p-3 sm:p-4">
                <div className="relative overflow-hidden rounded-lg mb-3 sm:mb-4">
                  <img
                    src={sneaker.image || "/placeholder.svg"}
                    alt={sneaker.name}
                    className="w-full h-48 sm:h-56 lg:h-64 object-cover transition-transform duration-300 group-hover:scale-110 cursor-pointer"
                    onClick={() => handleImageClick(sneaker)}
                  />
                  <Badge className="absolute top-2 right-2 bg-black text-white border border-gray-300 text-xs">
                    {sneaker.category}
                  </Badge>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-card-foreground mb-2 line-clamp-2">
                  {sneaker.name}
                </h3>

                <StarRating rating={sneaker.rating} />

                <p className="text-xl sm:text-2xl font-bold text-black mb-3">{sneaker.price}</p>

                <div className="mb-4">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2">Tallas disponibles:</p>
                  <div className="grid grid-cols-4 sm:flex sm:flex-wrap gap-1">
                    {sneaker.sizes.map((size) => (
                      <Badge key={size} variant="outline" className="text-xs justify-center">
                        {size}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-3 sm:p-4 pt-0">
                <Button
                  onClick={() => handleWhatsAppOrder(sneaker.name)}
                  className="w-full bg-black hover:bg-gray-800 text-white font-semibold transition-all duration-200 hover:scale-105 border border-gray-300 min-h-[48px] text-sm sm:text-base"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Comprar por WhatsApp
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Empty state */}
        {filteredSneakers.length === 0 && (
          <div className="text-center py-8 sm:py-12">
            <p className="text-muted-foreground text-base sm:text-lg px-4">
              No hay zapatillas disponibles en esta categoría.
            </p>
          </div>
        )}
      </div>

      <GraffitiParticles />
    </div>
  )
}
