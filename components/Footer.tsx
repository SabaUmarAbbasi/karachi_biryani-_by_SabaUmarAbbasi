"use client"

import { motion } from "framer-motion"
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-orange-600 to-red-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4">
              Special Unique Karachi Biriyani
            </h3>
            <p className="text-orange-100">
              Made by Saba Umar Abbasi
              <br />
              Queen of Hills, Murree
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Phone size={18} />
                <span>+92 XXX XXXXXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} />
                <span>info@karachibiriyani.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} />
                <span>Karachi, Pakistan</span>
              </div>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="bg-white/20 p-3 rounded-full hover:bg-white/30 transition-colors"
              >
                <Facebook size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="bg-white/20 p-3 rounded-full hover:bg-white/30 transition-colors"
              >
                <Instagram size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="bg-white/20 p-3 rounded-full hover:bg-white/30 transition-colors"
              >
                <Twitter size={24} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-white/20 mt-8 pt-8 text-center"
        >
          <p className="text-orange-100">
            © {currentYear} Special Unique Karachi Biriyani. Made with ❤️ by Saba Umar Abbasi. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
