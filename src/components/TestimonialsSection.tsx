import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useState } from 'react';

/**
 * Testimonials Section - Corporate Minimalism Design
 * Client reviews with smooth carousel transitions
 */

interface Testimonial {
  id: number;
  name: string;
  title: string;
  company: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    title: 'Founder',
    company: 'TechStart India',
    content: 'Dubey & Dubey Co. transformed our compliance process. Their team is professional, responsive, and truly understands startup challenges. Highly recommended!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Priya Sharma',
    title: 'Business Owner',
    company: 'Fashion Boutique',
    content: 'Finally found a consultant who explains things clearly! Their GST guidance saved us thousands. The peace of mind is worth every penny.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Amit Patel',
    title: 'Director',
    company: 'Manufacturing Solutions',
    content: 'Exceptional service quality. They handle everything from ITR to compliance with precision. Our business has grown 40% since we started working with them.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Neha Gupta',
    title: 'Freelancer',
    company: 'Digital Marketing',
    content: 'As a freelancer, tax filing was overwhelming. Dubey & Dubey made it simple and stress-free. Their support team is always available when I need them.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-accent rounded-full" />
            <span className="text-sm font-semibold text-accent uppercase tracking-wide">
              Testimonials
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Join thousands of satisfied clients who've transformed their business with our expert guidance.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Testimonial Card */}
          <motion.div
            key={currentIndex}
            variants={itemVariants}
            className="bg-white rounded-xl p-8 lg:p-12 shadow-lg border border-border"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {/* Star Rating */}
            <div className="flex gap-1 mb-4">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className="fill-accent text-accent"
                />
              ))}
            </div>

            {/* Quote */}
            <p className="text-lg text-foreground/80 leading-relaxed mb-8 italic">
              "{testimonials[currentIndex].content}"
            </p>

            {/* Author */}
            <div className="border-t border-border pt-6">
              <p className="font-bold text-primary text-lg">
                {testimonials[currentIndex].name}
              </p>
              <p className="text-foreground/60">
                {testimonials[currentIndex].title} at {testimonials[currentIndex].company}
              </p>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? 'bg-primary w-8' : 'bg-border'
                  }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              ←
            </motion.button>
            <motion.button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              →
            </motion.button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 gap-8 mt-20 text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <p className="text-4xl font-bold text-primary">1000+</p>
            <p className="text-foreground/60 mt-2">Happy Clients</p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <p className="text-4xl font-bold text-primary">4+</p>
            <p className="text-foreground/60 mt-2">Years Experience</p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <p className="text-4xl font-bold text-primary">100%</p>
            <p className="text-foreground/60 mt-2">Satisfaction Rate</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
