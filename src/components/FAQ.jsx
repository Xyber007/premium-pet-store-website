import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What vaccinations are required for cage-free boarding suites?",
      answer: "For the safety of all pets, we require proof of up-to-date vaccinations. For dogs: DHPP, Rabies, and Bordetella (kennel cough). For cats: FVRCP and Rabies. We request you to submit digital vaccination records at least 24 hours prior to check-in."
    },
    {
      question: "How long does a typical grooming spa session take?",
      answer: "A standard grooming session takes between 60 to 90 minutes depending on your pet's coat condition, breed size, and specific styling demands. Since we operate cage-free, we schedule staggered appointments to ensure your pet gets direct, uninterrupted styling attention."
    },
    {
      question: "Are your grooming products safe for dogs with skin allergies?",
      answer: "Yes, 100%. We only use organic, soap-free, and hypoallergenic shampoos formulated with oatmeal, aloe vera, and natural chamomile. We carry dedicated dermatological sets for pets with severe eczema or hot-spot flare-ups."
    },
    {
      question: "Do you offer local home delivery in Pune for boutique products?",
      answer: "Yes, we offer free same-day home delivery across Koregaon Park, Kalyani Nagar, and Boat Club Road for orders above ₹1,000. For other Pune locations (Baner, Kothrud, Hadapsar), we deliver within 24 hours via local courier services."
    },
    {
      question: "What is your cancellation or rescheduling policy?",
      answer: "We request at least 12 hours notice for cancelling or rescheduling spa appointments. This allows us to coordinate and allocate the reserved cage-free slot to another pet parent on our waiting list."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#f6f1e8] relative overflow-hidden">
      
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
            Boutique Information
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight">
            Frequently Asked <span className="italic font-light">Questions</span>
          </h2>
          <div className="w-12 h-[1px] bg-luxury-400 mx-auto mt-6" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-luxury-200/50 rounded-2xl overflow-hidden shadow-sm hover:border-luxury-300 transition-all duration-300"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-6 cursor-pointer select-none"
                >
                  <span className="font-serif text-sm md:text-base font-semibold text-primary-950 pr-4 leading-snug">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 md:px-8 pb-6 md:pb-8 text-xs md:text-sm text-primary-800/80 leading-relaxed font-light border-t border-luxury-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
