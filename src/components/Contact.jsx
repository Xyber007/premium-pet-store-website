import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    petType: 'dog',
    service: 'spa-grooming',
    date: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const servicesList = [
    { value: 'spa-grooming', label: 'Boutique Spa Grooming' },
    { value: 'luxury-boarding', label: 'Cage-Free Suite Boarding' },
    { value: 'diet-consult', label: 'Nutritional Diet Consultation' },
    { value: 'store-visit', label: 'Boutique Tour & Visit' }
  ];

  const petTypes = [
    { value: 'dog', label: 'Dog (Canine)' },
    { value: 'cat', label: 'Cat (Feline)' },
    { value: 'other', label: 'Other Companion' }
  ];

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required';
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
      tempErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.trim() && !emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!formData.date) tempErrors.date = 'Preferred Appointment Date is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF8F4] relative overflow-hidden">
      
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-[#f6f1e8] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Direct info & Map */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Section Tag */}
              <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
                Visit Paws & Whiskers
              </span>
              
              {/* Title */}
              <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight mb-8">
                Bring Your Pet to <br />
                <span className="italic font-light text-luxury-500">Our Koregaon Park Sanctuary</span>
              </h2>

              {/* Direct Details */}
              <div className="space-y-6 mb-12">
                <a href="tel:+919876543211" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0 group-hover:bg-primary-900 group-hover:text-luxury-400 transition-all duration-300">
                    <Phone size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider uppercase text-primary-800/50 font-bold">Boutique Desk</span>
                    <span className="text-xs md:text-sm font-semibold text-primary-950 group-hover:text-luxury-600 transition-colors">+91 98765 43211</span>
                  </div>
                </a>

                <a href="mailto:hello@pawsandwhiskers.in" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0 group-hover:bg-primary-900 group-hover:text-luxury-400 transition-all duration-300">
                    <Mail size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider uppercase text-primary-800/50 font-bold">Write Email</span>
                    <span className="text-xs md:text-sm font-semibold text-primary-950 group-hover:text-luxury-600 transition-colors">hello@pawsandwhiskers.in</span>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider uppercase text-primary-800/50 font-bold">Boutique Address</span>
                    <span className="text-xs md:text-sm font-semibold text-primary-950 leading-relaxed">
                      Lane 6, South Main Road, Koregaon Park, <br />
                      Pune, MH - 411001 (Opp. Starbucks)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0">
                    <Clock size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider uppercase text-primary-800/50 font-bold">Store Hours</span>
                    <span className="text-xs md:text-sm font-semibold text-primary-950 leading-relaxed">
                      Mon - Sun: 9:00 AM - 8:00 PM <br />
                      <span className="text-luxury-500 font-medium">Open All Days (Including Holidays)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Card */}
            <div className="w-full aspect-[16/9] rounded-[2rem] overflow-hidden border border-luxury-300 shadow-lg relative bg-luxury-100">
              <iframe
                title="Paws & Whiskers Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.9692476569106!2d73.8967!3d18.5362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!2d18.5362!3d73.8967!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-none pointer-events-auto"
                style={{ filter: 'grayscale(1) opacity(0.8) contrast(1.1) invert(0.05)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="bg-white border border-luxury-200/50 shadow-xl rounded-[2.5rem] p-8 md:p-12 w-full relative min-h-[500px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-primary-950 mb-2">Book Grooming or Boarding Slot</h3>
                      <p className="text-xs text-primary-800/60 font-light">
                        Provide details of your companion. Our receptionist will coordinate your booking confirmation.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Your Full Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Rajesh Patil"
                          className={`px-4 py-3 rounded-xl border text-xs text-primary-950 placeholder-primary-800/30 focus:outline-none focus:border-luxury-500 bg-[#FAF8F4] transition-colors ${
                            errors.name ? 'border-red-400 focus:border-red-400' : 'border-luxury-200'
                          }`}
                        />
                        {errors.name && (
                          <span className="text-[9px] text-red-500 flex items-center gap-1 mt-0.5">
                            <AlertCircle size={10} /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Phone input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="phone" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Mobile Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="98765 43210"
                          className={`px-4 py-3 rounded-xl border text-xs text-primary-950 placeholder-primary-800/30 focus:outline-none focus:border-luxury-500 bg-[#FAF8F4] transition-colors ${
                            errors.phone ? 'border-red-400 focus:border-red-400' : 'border-luxury-200'
                          }`}
                        />
                        {errors.phone && (
                          <span className="text-[9px] text-red-500 flex items-center gap-1 mt-0.5">
                            <AlertCircle size={10} /> {errors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Email input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Email Address (Optional)</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="rajesh@patil.com"
                          className="px-4 py-3 rounded-xl border border-luxury-200 text-xs text-primary-950 placeholder-primary-800/30 focus:outline-none focus:border-luxury-500 bg-[#FAF8F4] transition-colors"
                        />
                        {errors.email && (
                          <span className="text-[9px] text-red-500 flex items-center gap-1 mt-0.5">
                            <AlertCircle size={10} /> {errors.email}
                          </span>
                        )}
                      </div>

                      {/* Pet Type select */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="petType" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Pet Category</label>
                        <select
                          id="petType"
                          name="petType"
                          value={formData.petType}
                          onChange={handleChange}
                          className="px-4 py-3 rounded-xl border border-luxury-200 text-xs text-primary-950 bg-[#FAF8F4] focus:outline-none focus:border-luxury-500 transition-colors"
                        >
                          {petTypes.map((t) => (
                            <option key={t.value} value={t.value}>{t.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Required Service select */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="service" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Required Service</label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="px-4 py-3 rounded-xl border border-luxury-200 text-xs text-primary-950 bg-[#FAF8F4] focus:outline-none focus:border-luxury-500 transition-colors"
                        >
                          {servicesList.map((t) => (
                            <option key={t.value} value={t.value}>{t.label}</option>
                          ))}
                        </select>
                      </div>

                      {/* Preferred Date */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="date" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Preferred Visit Date *</label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className={`px-4 py-3 rounded-xl border text-xs text-primary-950 bg-[#FAF8F4] focus:outline-none focus:border-luxury-500 transition-colors ${
                            errors.date ? 'border-red-400 focus:border-red-400' : 'border-luxury-200'
                          }`}
                        />
                        {errors.date && (
                          <span className="text-[9px] text-red-500 flex items-center gap-1 mt-0.5">
                            <AlertCircle size={10} /> {errors.date}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Message textarea */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Pet Breed & Styling details (Optional)</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Milo is a 2-year old toy poodle, looking for a hand-scissored cut..."
                        className="px-4 py-3 rounded-xl border border-luxury-200 text-xs text-primary-950 placeholder-primary-800/30 focus:outline-none focus:border-luxury-500 bg-[#FAF8F4] transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-primary-900 hover:bg-primary-850 text-luxury-50 py-4 rounded-xl text-xs font-semibold uppercase tracking-widest transition-colors duration-300 shadow-lg cursor-pointer"
                    >
                      Request Booking
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center flex flex-col items-center max-w-sm mx-auto"
                  >
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                      className="w-16 h-16 rounded-full bg-luxury-100 text-luxury-600 flex items-center justify-center mb-6"
                    >
                      <CheckCircle2 size={36} />
                    </motion.div>

                    <h3 className="font-serif text-2xl font-semibold text-primary-950 mb-3">Booking Requested!</h3>
                    
                    <p className="text-xs md:text-sm text-primary-800/80 leading-relaxed font-light mb-8">
                      Thank you, **{formData.name}**. 
                      <br /><br />
                      Our boutique care coordinator will reach out to you at **+91 {formData.phone}** within 2 hours to confirm your slot for **{formData.date}**. We look forward to welcoming you and your pet!
                    </p>

                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          petType: 'dog',
                          service: 'spa-grooming',
                          date: '',
                          message: ''
                        });
                      }}
                      className="border border-luxury-400 text-luxury-600 px-6 py-2.5 rounded-full text-[10px] tracking-widest uppercase font-semibold hover:bg-luxury-100 transition-colors cursor-pointer"
                    >
                      Book Another Session
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
