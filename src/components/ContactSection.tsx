import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

/**
 * Contact Section - Corporate Minimalism Design
 * Contact form with compliance calendar and WhatsApp CTA
 */

const upcomingDeadlines = [
  { date: '15 Apr', task: 'GST Return Filing (GSTR-1)' },
  { date: '20 Apr', task: 'TDS Payment Deadline' },
  { date: '30 Apr', task: 'Monthly Return (GSTR-3B)' },
  { date: '15 May', task: 'PF & ESI Payment' },
  { date: '31 May', task: 'Income Tax ITR Filing' },
  { date: '10 Jun', task: 'Quarterly Compliance Review' },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', service: '', message: '' });
    }, 3000);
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
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
            Start Your Compliance Journey
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Get in touch with our experts for a free consultation tailored to your business needs.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 bg-secondary/30 rounded-xl p-8 border border-border"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">Free Consultation Form</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              {/* Service */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Service Required
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select a service</option>
                  <option value="itr">Tax & ITR Filing</option>
                  <option value="msme">MSME Registration</option>
                  <option value="gst">GST & Compliance</option>
                  <option value="advisory">Business Advisory</option>
                  <option value="financial">Financial Planning</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  {submitted ? '✓ Message Sent!' : 'Send Consultation Request'}
                </Button>
              </motion.div>
            </form>
          </motion.div>

          {/* Contact Info & Calendar */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-8"
          >
            {/* Contact Info */}
            <div className="bg-primary text-white rounded-xl p-8">
              <h3 className="text-xl font-bold mb-6">Contact Info</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Phone size={24} className="flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-white/80">+91 XXXXX XXXXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail size={24} className="flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-white/80">info@dubeydubey.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin size={24} className="flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-white/80">India (Pan-India Services)</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <motion.button
                className="w-full mt-8 bg-accent hover:bg-accent/90 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </motion.button>
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-secondary/50 rounded-xl p-6 border border-border">
              <h3 className="text-lg font-bold text-primary mb-4">Upcoming Deadlines</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {upcomingDeadlines.map((deadline, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3 pb-3 border-b border-border last:border-0"
                    whileHover={{ x: 4 }}
                  >
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-accent">{deadline.date}</span>
                    </div>
                    <p className="text-sm text-foreground/80 pt-1">{deadline.task}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
