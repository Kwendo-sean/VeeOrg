import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ProductCard } from './components/ProductCard';
import { AnimatedLogo } from './components/AnimatedLogo';
import { AboutSection } from './components/AboutSection';
import { Leaf, Phone, Mail, MapPin, Instagram, Music2 } from 'lucide-react';
import BodyButterImg from '../assets/BodyButter.jpeg';
import CharcoalImg from '../assets/CharcoalSoap.jpeg';
import FlavouredKomb from '../assets/FlavouredKomb.jpeg';
import GingerBud from '../assets/Ginger Bug.jpeg'; // <-- note the space!
import LipBalm from '../assets/LipBalm.jpeg';
import Scoby from '../assets/Scobyy.jpeg'; // or '../assets/scoby.jpeg'
import SeaMoss from '../assets/SeaMoss.jpeg';
import Tallow from '../assets/Tallow.jpeg';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  unit: string;
}

function App() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Show content after logo animation
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  const products: Product[] = [
    {
      id: 1,
      name: 'Body Butter',
      description: 'Premium Ceylon cinnamon sticks with sweet, delicate flavor. Perfect for teas, desserts, and savory dishes.',
      price: 'KSh 350',
      image: BodyButterImg,
      unit: '100g'
    },
    {
      id: 2,
      name: 'Charcoal Soap',
      description: 'Aromatic organic basil leaves, harvested fresh daily. Essential for Italian cuisine and Mediterranean dishes.',
      price: 'KSh 200',
      image: CharcoalImg,
      unit: '50g'
    },
    {
      id: 3,
      name: 'Flavoured Kombucha',
      description: 'Pure organic turmeric powder with high curcumin content. Known for its anti-inflammatory properties and golden color.',
      price: 'KSh 400',
      image: FlavouredKomb,
      unit: '150g'
    },
    {
      id: 4,
      name: 'Ginger Bud',
      description: 'Unprocessed organic honey from wildflower meadows. Pure, unfiltered sweetness straight from the hive.',
      price: 'KSh 600',
      image: GingerBud,
      unit: '250ml'
    },
    {
      id: 5,
      name: 'Lip Balm',
      description: 'Whole organic black peppercorns with intense, bold flavor. Essential for any spice collection.',
      price: 'KSh 300',
      image: LipBalm,
      unit: '100g'
    },
    {
      id: 6,
      name: 'Scoby',
      description: 'Premium organic Japanese green tea leaves. Rich in antioxidants with a refreshing, grassy flavor.',
      price: 'KSh 450',
      image: Scoby,
      unit: '75g'
    },
    {
      id: 7,
      name: 'Sea Moss',
      description: 'Aromatic whole cumin seeds for authentic Middle Eastern and Indian flavors. Earthy and warming.',
      price: 'KSh 280',
      image: SeaMoss,
      unit: '100g'
    },
    {
      id: 8,
      name: 'Tallow',
      description: 'Premium Madagascar vanilla beans for exquisite desserts. Rich, creamy flavor with floral notes.',
      price: 'KSh 800',
      image: Tallow,
      unit: '2 beans'
    },
  ];

  const handleWhatsAppContact = () => {
    window.open('https://wa.me/254794191779?text=Hello!%20I%20have%20a%20question%20about%20your%20organic%20products', '_blank');
  };

  const handleInstagram = () => {
    window.open('https://www.instagram.com/veeorganics_/', '_blank');
  };

  const handleTikTok = () => {
    window.open('https://www.tiktok.com/@becausefreewillexists', '_blank');
  };

  return (
    <div className="min-h-screen bg-[#faf8f3]">
      <AnimatedLogo />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#faf8f3] via-[#f4e4b7] to-[#faf8f3]">
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-20 w-96 h-96 bg-[#7d1f3f] rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 pt-32 pb-20 md:pt-44 md:pb-28 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7d1f3f] text-[#f4e4b7] rounded-full mb-8 shadow-lg"
              >
                <Leaf className="w-4 h-4" />
                <span className="text-sm font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>Certified 100% Organic & Natural</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                style={{ fontFamily: 'Playfair Display, serif' }}
                className="text-5xl md:text-6xl lg:text-7xl mb-8 text-[#7d1f3f] leading-tight"
              >
                Elevate Your Culinary
                <span className="block bg-gradient-to-r from-[#7d1f3f] to-[#d4af37] bg-clip-text text-transparent">
                  Experience
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                style={{ fontFamily: 'Inter, sans-serif' }}
                className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed"
              >
                Discover the finest selection of organic spices, herbs, and natural ingredients, 
                sourced directly from us to bring authentic, bold flavors to your kitchen and healthy skin
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <button
                  onClick={handleWhatsAppContact}
                  className="inline-flex items-center gap-3 bg-[#7d1f3f] hover:bg-[#5a1630] text-[#f4e4b7] px-8 py-4 rounded-full transition-all duration-300 hover:gap-4 shadow-lg hover:shadow-2xl"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">Order on WhatsApp</span>
                </button>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleInstagram}
                    className="w-12 h-12 rounded-full bg-white hover:bg-[#7d1f3f] text-[#7d1f3f] hover:text-[#f4e4b7] flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleTikTok}
                    className="w-12 h-12 rounded-full bg-white hover:bg-[#7d1f3f] text-[#7d1f3f] hover:text-[#f4e4b7] flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg"
                    aria-label="TikTok"
                  >
                    <Music2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
              >
                <div className="text-center">
                  <div style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl text-[#7d1f3f] mb-2">10+</div>
                  <div style={{ fontFamily: 'Inter, sans-serif' }} className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl text-[#7d1f3f] mb-2">10+</div>
                  <div style={{ fontFamily: 'Inter, sans-serif' }} className="text-sm text-gray-600">Premium Products</div>
                </div>
                <div className="text-center">
                  <div style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl text-[#7d1f3f] mb-2">100%</div>
                  <div style={{ fontFamily: 'Inter, sans-serif' }} className="text-sm text-gray-600">Organic Certified</div>
                </div>
                <div className="text-center">
                  <div style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl text-[#7d1f3f] mb-2">24/7</div>
                  <div style={{ fontFamily: 'Inter, sans-serif' }} className="text-sm text-gray-600">Support Available</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="container mx-auto px-4 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4">
              <div className="flex items-center gap-2 text-[#d4af37]">
                <div className="w-12 h-0.5 bg-[#d4af37]"></div>
                <Leaf className="w-6 h-6" />
                <div className="w-12 h-0.5 bg-[#d4af37]"></div>
              </div>
            </div>
            <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl md:text-5xl mb-4 text-[#7d1f3f]">
              Our Premium Collection
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-lg text-gray-600 max-w-2xl mx-auto">
              Handpicked with care, delivered with love. Each product tells a story of quality and tradition.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showContent ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto"
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 30 }}
                transition={{ duration: 0.6, delay: 1 + (index * 0.1) }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* About Section */}
        <AboutSection />

        {/* Contact Section */}
        <section className="py-20 bg-gradient-to-br from-[#faf8f3] to-[#f4e4b7]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl md:text-5xl text-[#7d1f3f] mb-6">
                  Get In Touch
                </h2>
                <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-lg text-gray-700">
                  Have questions? We're here to help! Reach out to us through any of these channels.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 border-2 border-[#d4af37]/20"
                >
                  <div className="w-14 h-14 bg-[#7d1f3f] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-7 h-7 text-[#f4e4b7]" />
                  </div>
                  <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-xl text-[#7d1f3f] mb-2">
                    WhatsApp
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-gray-600 mb-4">
                    +254 794 191 779
                  </p>
                  <button
                    onClick={handleWhatsAppContact}
                    className="text-[#7d1f3f] hover:text-[#5a1630] text-sm font-medium"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Send Message →
                  </button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 border-2 border-[#d4af37]/20"
                >
                  <div className="w-14 h-14 bg-[#7d1f3f] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Instagram className="w-7 h-7 text-[#f4e4b7]" />
                  </div>
                  <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-xl text-[#7d1f3f] mb-2">
                    Instagram
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-gray-600 mb-4">
                    @veeorganics
                  </p>
                  <button
                    onClick={handleInstagram}
                    className="text-[#7d1f3f] hover:text-[#5a1630] text-sm font-medium"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Follow Us →
                  </button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 border-2 border-[#d4af37]/20"
                >
                  <div className="w-14 h-14 bg-[#7d1f3f] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Music2 className="w-7 h-7 text-[#f4e4b7]" />
                  </div>
                  <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-xl text-[#7d1f3f] mb-2">
                    TikTok
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-gray-600 mb-4">
                    @veeorganics
                  </p>
                  <button
                    onClick={handleTikTok}
                    className="text-[#7d1f3f] hover:text-[#5a1630] text-sm font-medium"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Watch Videos →
                  </button>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="mt-12 bg-white rounded-2xl p-8 text-center border-2 border-[#d4af37]/20"
              >
                <MapPin className="w-8 h-8 text-[#7d1f3f] mx-auto mb-3" />
                <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-xl text-[#7d1f3f] mb-2">
                  Location
                </h3>
                <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-gray-600">
                  Nairobi, Kenya<br />
                  <span className="text-sm">Serving customers nationwide</span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#7d1f3f] text-[#f4e4b7] py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
                <div>
                  <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-2xl mb-4">Vee Organics</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-[#f4e4b7]/80 text-sm leading-relaxed">
                    Bringing you the finest organic spices and herbs from sustainable farms to your kitchen.
                  </p>
                </div>
                

                
                <div>
                  <h4 style={{ fontFamily: 'Playfair Display, serif' }} className="text-lg mb-4">Follow Us</h4>
                  <div className="flex gap-3">
                    <button
                      onClick={handleInstagram}
                      className="w-10 h-10 rounded-full bg-[#f4e4b7]/10 hover:bg-[#f4e4b7] text-[#f4e4b7] hover:text-[#7d1f3f] flex items-center justify-center transition-all duration-300"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </button>
                    <button
                      onClick={handleTikTok}
                      className="w-10 h-10 rounded-full bg-[#f4e4b7]/10 hover:bg-[#f4e4b7] text-[#f4e4b7] hover:text-[#7d1f3f] flex items-center justify-center transition-all duration-300"
                      aria-label="TikTok"
                    >
                      <Music2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={handleWhatsAppContact}
                      className="w-10 h-10 rounded-full bg-[#f4e4b7]/10 hover:bg-[#f4e4b7] text-[#f4e4b7] hover:text-[#7d1f3f] flex items-center justify-center transition-all duration-300"
                      aria-label="WhatsApp"
                    >
                      <Phone className="w-5 h-5" />
                    </button>
                  </div>
                  <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-[#f4e4b7]/80 text-sm mt-6">
                    <Mail className="w-4 h-4 inline mr-2" />
                    info@veeorganics.co.ke
                  </p>
                </div>
              </div>
              
              <div className="border-t border-[#f4e4b7]/20 pt-8 text-center">
                <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-[#f4e4b7]/70 text-sm">
                  © 2026 Vee Organics. All rights reserved. | Crafted with love for organic food enthusiasts.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}

export default App;
