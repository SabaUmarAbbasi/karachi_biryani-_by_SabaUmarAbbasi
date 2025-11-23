"use client"

import { motion } from "framer-motion"
import { Heart, Award, Users, Flame } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Made with Passion",
      description: "Every dish is prepared with love and dedication to authentic flavors",
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "Quality First",
      description: "We use only the finest ingredients and traditional cooking methods",
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Family Tradition",
      description: "Recipes passed down through generations, perfected over time",
    },
    {
      icon: <Flame className="w-12 h-12" />,
      title: "Authentic Taste",
      description: "True Karachi flavors that transport you to the streets of Pakistan",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent"
        >
          Our Story
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4"
        >
          A journey of flavors, passion, and authenticity
        </motion.p>
      </section>

      {/* Main Story */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 mb-16"
        >
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Welcome to <span className="font-bold text-primary">Special Unique Karachi Biriyani</span>, 
              where tradition meets excellence. Our restaurant is the brainchild of{" "}
              <span className="font-bold text-primary">Saba Umar Abbasi</span>, a passionate culinary artist 
              from the beautiful hills of Murree.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              Saba's journey began when she move <span className="font-semibold">Murree</span> to <span className="font-semibold">Karachi</span>, 
              . Growing up surrounded 
              by aromatic spices and the love of family cooking, she developed a deep appreciation for the 
              traditional recipes that make Karachi cuisine so special.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              After years of perfecting her craft, Saba decided to share her passion with the world. 
              Special Unique Karachi Biriyani was born from a simple mission:{" "}
              <span className="italic font-medium">
                to bring the authentic taste of Karachi to every table, made with the same love 
                and care as a home-cooked meal.
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Every dish we serve is a tribute to Saba's heritage and her commitment to quality. 
              From the carefully selected basmati rice to the perfectly balanced blend of spices, 
              each biriyani tells a story of tradition, excellence, and love.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-orange-100 to-red-100 p-6 rounded-lg border-l-4 border-primary"
            >
              <p className="text-xl font-semibold text-gray-800 italic">
                "Food is not just about taste, it's about creating memories and bringing people together. 
                Every plate that leaves our kitchen carries a piece of my heart and heritage."
              </p>
              <p className="text-right mt-4 font-bold text-primary">— Saba Umar Abbasi</p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              Today, Special Unique Karachi Biriyani has become a beloved destination for food lovers 
              who crave authentic Pakistani cuisine. Whether you're a Karachi native missing the taste 
              of home or someone discovering these flavors for the first time, we invite you to 
              experience the magic of our kitchen.
            </motion.p>
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-900"
        >
          Our Values
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="text-primary mb-4">{value.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                {value.title}
              </h3>
              <p className="text-gray-600 text-lg">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
