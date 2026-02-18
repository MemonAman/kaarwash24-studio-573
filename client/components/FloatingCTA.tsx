import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

export default function FloatingCTA() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "Car Wash",
    preferredDate: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create WhatsApp message with user information
    const message = `Hi, I'd like to book a car detailing appointment.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.serviceType}
Preferred Date: ${formData.preferredDate || "To be decided"}

Please confirm availability. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917480011800?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    // Reset form and close modal
    setFormData({
      name: "",
      phone: "",
      email: "",
      serviceType: "Car Wash",
      preferredDate: "",
    });
    setShowModal(false);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.div
        className="fixed bottom-8 right-8 z-40"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        whileHover={{ scale: 1.05 }}
      >
        <button
          onClick={() => setShowModal(true)}
          className="relative overflow-hidden px-6 py-3 bg-accent text-accent-foreground font-bold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl inline-block btn-hover-effect focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
          aria-label="Open appointment booking form"
        >
          Book Now
        </button>
      </motion.div>

      {/* Modal */}
      {showModal && (
        <motion.div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setShowModal(false)}
          role="presentation"
        >
          <motion.div
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-visible my-auto focus:outline-none focus:ring-2 focus:ring-accent"
            initial={{ scale: 0.8, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 30 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
          >
            {/* Animated background */}
            <motion.div
              className="absolute top-0 right-0 w-40 h-40 bg-accent/15 rounded-full blur-3xl"
              animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10">
              {/* Close button */}
              <motion.button
                onClick={() => setShowModal(false)}
                className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center text-primary/60 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Close appointment booking modal"
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Header */}
              <motion.div
                className="mb-6 text-center pr-8"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-3xl font-black text-primary mb-2" id="booking-title">Book Your Appointment</h2>
                <p className="text-muted-foreground text-sm">Fill in your details and we'll connect with you via WhatsApp</p>
              </motion.div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto">
                {/* Name Field */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="group"
                >
                  <label htmlFor="floating-name" className="block text-sm font-semibold text-primary mb-2">
                    Your Name *
                  </label>
                  <motion.input
                    id="floating-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                {/* Phone Field */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="group"
                >
                  <label htmlFor="floating-phone" className="block text-sm font-semibold text-primary mb-2">
                    Phone Number *
                  </label>
                  <motion.input
                    id="floating-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="+91 XXXXXXXXXX"
                    className="w-full px-4 py-2.5 border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                {/* Email Field */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="group"
                >
                  <label htmlFor="floating-email" className="block text-sm font-semibold text-primary mb-2">
                    Email Address *
                  </label>
                  <motion.input
                    id="floating-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                {/* Service Type Field */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="group"
                >
                  <label htmlFor="floating-service" className="block text-sm font-semibold text-primary mb-2">
                    Service Type *
                  </label>
                  <motion.select
                    id="floating-service"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <option value="Car Wash">Professional Car Wash</option>
                    <option value="Interior Detailing">Interior Detailing</option>
                    <option value="Ceramic Coating">Ceramic Coating</option>
                    <option value="Paint Protection">Paint Protection</option>
                    <option value="Wheel Care">Wheel Care</option>
                    <option value="Full Detail Package">Full Detail Package</option>
                  </motion.select>
                </motion.div>

                {/* Preferred Date Field - Native Input */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="group"
                >
                  <label htmlFor="floating-date" className="block text-sm font-semibold text-primary mb-2">
                    Preferred Date (Optional)
                  </label>
                  <motion.input
                    id="floating-date"
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split("T")[0]} // Restrict past dates
                    className="w-full px-4 py-2.5 border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-gray-700"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground font-bold rounded-lg shadow-lg hover:shadow-2xl transition-all relative overflow-hidden group mt-6 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Send via WhatsApp
                  </span>
                </motion.button>

                {/* Info Text */}
                <motion.p
                  className="text-xs text-muted-foreground text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                >
                  💬 You'll be redirected to WhatsApp to confirm your booking
                </motion.p>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
