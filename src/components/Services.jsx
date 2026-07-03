import React from 'react';
import { Sparkles, Home, ShieldAlert, Award, Compass, HeartPulse, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services() {
  const treatments = [
    {
      id: 1,
      title: 'Boutique Grooming Spa',
      description: 'Pamper your pet with natural chemical-free aromatherapy baths, breed-specific scissoring, nail filing, and dynamic paw therapeutic massages.',
      icon: Sparkles,
      priceEstimate: 'From ₹1,200',
      timeframe: '60-90 Minutes',
      features: ['Aromatherapy bath', 'Hand blow-drying (no cages)', 'Paw pad balms applied']
    },
    {
      id: 2,
      title: 'Cage-Free Luxury Suites',
      description: 'Spacious, climate-controlled private rooms equipped with orthopedic bedding, active daily walk routines, and live webcam access for pet owners.',
      icon: Home,
      priceEstimate: 'From ₹1,500/night',
      timeframe: 'Custom Stay duration',
      features: ['Orthopedic pet beds', '24/7 camera access feed', 'Supervised group plays']
    },
    {
      id: 3,
      title: 'Nutritional Diet Mappings',
      description: 'Personalized dietary mapping formulations using organic, clean ingredients tailored to combat food allergies, coat issues, and weight metrics.',
      icon: HeartPulse,
      priceEstimate: '₹800/session',
      timeframe: '45 Minutes',
      features: ['Enzyme deficiency checks', 'Raw diet transitions plan', 'Breed allergy screenings']
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#FAF8F4] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
            Spa & Care Services
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight">
            Elevating Wellness with <span className="italic font-light">Custom Pampering</span>
          </h2>
          <div className="w-12 h-[1px] bg-luxury-400 mx-auto mt-6" />
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {treatments.map((treatment) => {
            const IconComponent = treatment.icon;
            return (
              <div
                key={treatment.id}
                className="group bg-white border border-luxury-200/50 shadow-sm rounded-3xl p-8 hover:shadow-xl hover:border-luxury-300 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  {/* Icon Shield */}
                  <div className="w-12 h-12 rounded-2xl bg-luxury-100/60 text-luxury-600 flex items-center justify-center mb-6 group-hover:bg-primary-900 group-hover:text-luxury-400 transition-all duration-500">
                    <IconComponent size={22} className="group-hover:rotate-6 transition-transform" />
                  </div>

                  {/* Content */}
                  <h3 className="font-serif text-lg font-semibold text-primary-950 group-hover:text-luxury-600 transition-colors duration-300 mb-3">
                    {treatment.title}
                  </h3>
                  <p className="text-xs md:text-sm text-primary-800/70 font-light leading-relaxed mb-6">
                    {treatment.description}
                  </p>

                  {/* Micro Features list */}
                  <div className="space-y-2 mb-6">
                    {treatment.features.map((feat, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-luxury-400" />
                        <span className="text-[10px] uppercase tracking-wider text-primary-800/80 font-medium">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footing detail */}
                <div className="pt-4 border-t border-luxury-100 flex items-center justify-between text-[10px] tracking-widest uppercase font-semibold text-luxury-500">
                  <span>{treatment.timeframe}</span>
                  <span className="text-primary-900/60 group-hover:text-primary-900 transition-colors">
                    {treatment.priceEstimate}
                  </span>
                </div>

              </div>
            );
          })}
        </div>

        {/* Floating Call to Action */}
        <div className="text-center mt-16">
          <p className="text-xs text-primary-800/60 font-light mb-4">
            Need a custom styling assessment or boarding tour in Koregaon Park?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-luxury-600 hover:text-primary-900 transition-colors group"
          >
            <span>Book a personalized pet grooming assessment</span>
            <span className="w-6 h-[1px] bg-luxury-500 group-hover:w-10 transition-all duration-300" />
          </a>
        </div>

      </div>
    </section>
  );
}
