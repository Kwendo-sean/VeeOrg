import { Leaf, Heart, Award, Truck } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutSection() {
  const features = [
    {
      icon: Leaf,
      title: "100% Organic",
      description: "All our products are certified organic, grown without synthetic pesticides or fertilizers"
    },
    {
      icon: Heart,
      title: "Ethically Sourced",
      description: "We work directly with farmers who practice sustainable and ethical farming methods"
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Every product is hand-selected and quality tested to ensure the finest standards"
    },
    {
      icon: Truck,
      title: "Fresh Delivery",
      description: "Products are packed fresh and delivered to maintain maximum flavor and potency"
    }
  ];

  return (
    <section className="py-20 bg-[#7d1f3f] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'Playfair Display, serif' }} 
            className="text-4xl md:text-5xl text-[#f4e4b7] mb-6"
          >
            Why Choose Vee Organics?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'Inter, sans-serif' }} 
            className="text-lg text-[#f4e4b7]/90 leading-relaxed"
          >
            We're passionate about bringing you the finest organic spices and herbs, 
            carefully sourced from sustainable farms to your kitchen with love.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#faf8f3] rounded-2xl p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-[#d4af37]/20"
            >
              <div className="w-16 h-16 bg-[#7d1f3f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-[#f4e4b7]" />
              </div>
              <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-xl text-[#7d1f3f] mb-3">
                {feature.title}
              </h3>
              <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
