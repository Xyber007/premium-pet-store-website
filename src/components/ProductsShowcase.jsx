import React, { useState } from 'react';
import { MessageSquare, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductsShowcase() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Collection' },
    { id: 'food', name: 'Organic Treats' },
    { id: 'apparel', name: 'Designer Apparel' },
    { id: 'beds', name: 'Beds & Toys' },
  ];

  const products = [
    {
      id: 1,
      category: 'food',
      title: 'Dehydrated Lamb Jerky',
      description: '100% grass-fed lamb meat, slow-cured with zero preservatives or synthetic additives.',
      price: '₹550',
      img: 'https://images.unsplash.com/photo-1582791694770-cbd19046ae89?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 2,
      category: 'apparel',
      title: 'Waterproof Brass Collar',
      description: 'Sleek dirt-resistant polymer straps reinforced with high-end gold brass buckles.',
      price: '₹1,200',
      img: 'https://images.unsplash.com/photo-1541599540903-216a46ca1ad0?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 3,
      category: 'beds',
      title: 'Orthopedic Memory Bed',
      description: 'Medical-grade pressure relief foam wrapped in a breathable, washable organic cover.',
      price: '₹3,500',
      img: 'https://images.unsplash.com/photo-1541806343-6612721141b9?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 4,
      category: 'beds',
      title: 'Smart Laser Chaser Toy',
      description: 'Automated 360° motion-sensor laser game designed for cat play and exercise loops.',
      price: '₹1,850',
      img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 5,
      category: 'apparel',
      title: 'Monsoon Adventure Parka',
      description: 'Double-layered water-repellent dog raincoat with reflective linings and chest straps.',
      price: '₹1,600',
      img: 'https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 6,
      category: 'food',
      title: 'Freeze-Dried Salmon Bites',
      description: 'Wild salmon bites rich in Omega-3 acids to improve pet skin barriers and coat shine.',
      price: '₹680',
      img: 'https://images.unsplash.com/photo-1608454509000-193ef5af1e12?auto=format&fit=crop&w=400&q=80',
    }
  ];

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  const getWhatsAppLink = (productTitle) => {
    return `https://wa.me/919876543210?text=Hi%2C%20I'd%20like%20to%20enquire%20about%20purchasing%20the%20"${encodeURIComponent(productTitle)}"%20at%20Paws%20%26%20Whiskers.`;
  };

  return (
    <section id="collection" className="py-24 bg-[#f6f1e8] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
            Boutique Collection
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight">
            Curated Essentials for <span className="italic font-light">Sophisticated Pets</span>
          </h2>
          <div className="w-12 h-[1px] bg-luxury-400 mx-auto mt-6" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer relative ${
                activeCategory === cat.id
                  ? 'text-white'
                  : 'text-primary-900/60 hover:text-primary-900 border border-primary-900/10 hover:border-primary-900/20'
              }`}
            >
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="activeProductCategoryBg"
                  className="absolute inset-0 bg-primary-900 rounded-full -z-10"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                key={product.id}
                className="group bg-white border border-luxury-200/50 shadow-sm rounded-[2rem] overflow-hidden hover:shadow-xl hover:border-luxury-300 transition-all duration-500 flex flex-col"
              >
                {/* Image Wrap */}
                <div className="aspect-[4/3] overflow-hidden relative bg-primary-50">
                  <img 
                    src={product.img} 
                    alt={product.title} 
                    className="w-full h-full object-cover image-zoom-hover"
                  />
                  <div className="absolute right-4 top-4 bg-glass border border-luxury-200/50 px-3 py-1 rounded-full text-xs font-bold text-primary-900 shadow-sm">
                    {product.price}
                  </div>
                </div>

                {/* Content Wrap */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-primary-950 group-hover:text-luxury-600 transition-colors duration-300 mb-2">
                      {product.title}
                    </h3>
                    <p className="text-xs md:text-sm text-primary-800/70 font-light leading-relaxed mb-6">
                      {product.description}
                    </p>
                  </div>

                  {/* Order Button */}
                  <a
                    href={getWhatsAppLink(product.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 border border-luxury-500 rounded-xl text-[10px] tracking-widest uppercase font-bold text-luxury-600 hover:bg-luxury-600 hover:text-white transition-all duration-300 group/btn"
                  >
                    <MessageSquare size={13} />
                    <span>Send Order Inquiry</span>
                    <ArrowUpRight size={12} className="opacity-60 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
