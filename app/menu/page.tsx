"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import OrderModal from "@/components/OrderModal"

export default function MenuPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")

  const categories = ["All", "Biriyani", "BBQ", "Karahi", "Drinks", "Deals"]

  const menuItems = [
    // Biriyani
    {
      category: "Biriyani",
      title: "Special Chicken Biriyani",
      description: "Aromatic basmati rice with tender chicken, special spices, and raita",
      price: "Rs. 450",
      image: "🍛",
    },
    {
      category: "Biriyani",
      title: "Mutton Biriyani",
      description: "Succulent mutton pieces cooked with premium basmati rice",
      price: "Rs. 650",
      image: "🍛",
    },
    {
      category: "Biriyani",
      title: "Beef Biriyani",
      description: "Flavorful beef biriyani with traditional Karachi spices",
      price: "Rs. 550",
      image: "🍛",
    },
    {
      category: "Biriyani",
      title: "Prawn Biriyani",
      description: "Fresh prawns with fragrant rice and coastal spices",
      price: "Rs. 850",
      image: "🍤",
    },

    // BBQ
    {
      category: "BBQ",
      title: "Chicken Tikka",
      description: "Grilled marinated chicken pieces with mint chutney",
      price: "Rs. 600",
      image: "🍗",
    },
    {
      category: "BBQ",
      title: "Seekh Kabab",
      description: "Minced meat kababs grilled to perfection",
      price: "Rs. 500",
      image: "🍢",
    },
    {
      category: "BBQ",
      title: "Malai Boti",
      description: "Creamy marinated chicken chunks, grilled on charcoal",
      price: "Rs. 650",
      image: "🍗",
    },
    {
      category: "BBQ",
      title: "BBQ Platter",
      description: "Mix of chicken tikka, seekh kabab, and malai boti",
      price: "Rs. 1200",
      image: "🍖",
    },

    // Karahi
    {
      category: "Karahi",
      title: "Chicken Karahi",
      description: "Traditional karahi with fresh tomatoes and green chilies",
      price: "Rs. 1100",
      image: "🍲",
    },
    {
      category: "Karahi",
      title: "Mutton Karahi",
      description: "Tender mutton cooked in authentic karahi style",
      price: "Rs. 1500",
      image: "🍲",
    },
    {
      category: "Karahi",
      title: "White Karahi",
      description: "Creamy white karahi with special spices",
      price: "Rs. 1300",
      image: "🥘",
    },

    // Drinks
    {
      category: "Drinks",
      title: "Fresh Lemon Soda",
      description: "Refreshing homemade lemon soda",
      price: "Rs. 120",
      image: "🍋",
    },
    {
      category: "Drinks",
      title: "Mint Margarita",
      description: "Cool mint drink with lemon and ice",
      price: "Rs. 150",
      image: "🍹",
    },
    {
      category: "Drinks",
      title: "Lassi",
      description: "Traditional sweet or salty yogurt drink",
      price: "Rs. 130",
      image: "🥛",
    },
    {
      category: "Drinks",
      title: "Cold Drinks",
      description: "Coca Cola, Sprite, Fanta",
      price: "Rs. 80",
      image: "🥤",
    },

    // Deals
    {
      category: "Deals",
      title: "Family Deal",
      description: "Chicken Karahi + 4 Naans + 1.5L Drink + Raita",
      price: "Rs. 1800",
      image: "🎉",
    },
    {
      category: "Deals",
      title: "Biriyani Deal",
      description: "2 Chicken Biriyani + 2 Drinks + Raita",
      price: "Rs. 950",
      image: "🎊",
    },
    {
      category: "Deals",
      title: "BBQ Deal",
      description: "BBQ Platter + 4 Naans + 4 Drinks",
      price: "Rs. 1500",
      image: "🎁",
    },
  ]

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory)

  return (
    <>
      <OrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
        {/* Header */}
        <section className="py-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent"
          >
            Our Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4"
          >
            Explore our delicious selection of authentic Karachi cuisine
          </motion.p>
        </section>

        {/* Category Filter */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className="transition-all"
              >
                {category}
              </Button>
            ))}
          </motion.div>
        </div>

        {/* Menu Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <Card className="h-full hover:shadow-2xl transition-shadow cursor-pointer bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="text-6xl mb-4 text-center">{item.image}</div>
                    <CardTitle className="text-xl font-bold text-gray-900">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-primary">
                        {item.price}
                      </span>
                      <Button
                        size="sm"
                        onClick={() => setIsModalOpen(true)}
                        className="hover:scale-105 transition-transform"
                      >
                        Order
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
