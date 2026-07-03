import React, { useEffect, useRef, useState } from 'react';
import { Award, GraduationCap, CheckCircle2 } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

function Counter({ value, suffix = '', duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value, 10);
      if (start === end) return;

      const totalMiliseconds = duration * 1000;
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 40);
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const features = [
    "Certified Canine & Feline Nutritionist (UK Institute)",
    "Cage-Free & Stress-Free Boutique Layout Architecture",
    "Aromatherapy-infused chemical-free pet shampoos used",
    "Custom diets formulated for specific breed requirements",
  ];

  return (
    <section id="about" className="py-24 bg-[#f6f1e8] relative overflow-hidden">
      
      {/* Editorial Watermark */}
      <div className="absolute right-0 bottom-0 text-[10rem] font-serif text-[#ebe1d0]/25 font-bold select-none pointer-events-none translate-y-12 translate-x-12">
        Paws
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Overlapping Image Grid */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Main Director Portrait */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden border border-luxury-300 shadow-2xl z-10 bg-primary-900"
            >
              <img 
                src="https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=800&q=80" 
                alt="Radhika Sen - Pet Stylist & Director" 
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 image-zoom-hover"
              />
            </motion.div>

            {/* Overlapping Secondary Detail Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 w-1/2 aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-xl z-20 hidden sm:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=400&q=80" 
                alt="Boutique visual dog toys display" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Framed border highlight */}
            <div className="absolute top-8 left-8 w-full max-w-sm aspect-[3/4] border-2 border-luxury-400 rounded-3xl -z-10 pointer-events-none translate-x-4 translate-y-4" />
          </div>

          {/* About Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Section Tag */}
            <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
              Boutique Philosophy
            </span>

            {/* Title */}
            <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight mb-6">
              A Haven Mapped for <span className="italic font-light">Pet Wellness</span>
            </h2>

            {/* Biography */}
            <p className="text-sm md:text-base text-primary-800/80 leading-relaxed font-light mb-4">
              At Paws & Whiskers, we believe pets are family members deserving of premium lifestyle standards. Led by **Radhika Sen**, our Koregaon Park boutique is designed to be an anxiety-free sanctuary.
            </p>
            <p className="text-sm md:text-base text-primary-800/80 leading-relaxed font-light mb-8">
              We replace standard metal grooming cages with soft, calming open suites. Combining custom breed-specific nutrition mappings with organic coat grooming treatments, we ensure your pets feel rejuvenated and glow with natural health.
            </p>

            {/* Credentials / Bullet points */}
            <div className="space-y-4 mb-8">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 text-luxury-500 shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-xs md:text-sm text-primary-900/90 font-medium">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats row with counter hooks */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-luxury-300/40">
              <div className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-primary-900 leading-none">
                  <Counter value="10" suffix="+" />
                </span>
                <span className="text-[9px] tracking-wider uppercase text-luxury-600 font-semibold mt-2">
                  Years of Care
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-primary-900 leading-none">
                  <Counter value="1500" suffix="+" />
                </span>
                <span className="text-[9px] tracking-wider uppercase text-luxury-600 font-semibold mt-2">
                  Happy Paws
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-primary-900 leading-none">
                  <Counter value="99" suffix="%" />
                </span>
                <span className="text-[9px] tracking-wider uppercase text-luxury-600 font-semibold mt-2">
                  Satisfaction
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
