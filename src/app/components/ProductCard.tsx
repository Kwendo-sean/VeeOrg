import { ShoppingBag, Star } from 'lucide-react';

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  unit?: string;
  organic?: boolean;
}

export function ProductCard({ name, description, price, image, unit = "100g", organic = true }: ProductCardProps) {
  const handleOrder = () => {
    const message = encodeURIComponent(`Hi, I'd like to order ${name} (${price})`);
    window.open(`https://wa.me/254794191779?text=${message}`, '_blank');
  };

  return (
    <div className="group relative bg-[#faf8f3] rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 border-[#d4af37]/20 hover:border-[#d4af37]">
      {organic && (
        <div className="absolute top-4 right-4 z-10 bg-[#7d1f3f] text-[#f4e4b7] px-3 py-1 rounded-full text-xs font-medium shadow-lg">
          100% Organic
        </div>
      )}
      
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#f4e4b7] to-[#faf8f3]">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      
      <div className="p-6 space-y-4">
        <div>
          <div className="flex items-start justify-between mb-2">
            <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-2xl text-[#7d1f3f]">{name}</h3>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-[#d4af37] text-[#d4af37]" />
              ))}
            </div>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
            {description}
          </p>
          <p className="text-xs text-[#7d1f3f]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
            Package: {unit}
          </p>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-[#d4af37]/20">
          <div>
            <p className="text-xs text-gray-500 mb-0.5">Price</p>
            <span style={{ fontFamily: 'Playfair Display, serif' }} className="text-3xl text-[#7d1f3f]">{price}</span>
          </div>
          <button
            onClick={handleOrder}
            className="bg-[#7d1f3f] hover:bg-[#5a1630] text-[#f4e4b7] px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 hover:gap-3 hover:shadow-lg"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-sm font-medium">Order Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
