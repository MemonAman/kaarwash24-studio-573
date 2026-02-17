import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle, Instagram, Facebook, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import { AnimatedCard, AnimatedIconHover } from "@/components/animated";
import GsapContactHeroBackground from "@/components/GsapContactHeroBackground";
import GsapCommunicationBackground from "@/components/GsapCommunicationBackground";
import GsapLocationTimeBackground from "@/components/GsapLocationTimeBackground";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [bookingFormData, setBookingFormData] = useState({
    name: "",
    phone: "",
    serviceType: "Car Wash",
    preferredDate: "",
  });

  const [showBookingModal, setShowBookingModal] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBookingInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setBookingFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create WhatsApp message
    const message = `New Message from Contact Form

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}`;

    // Encode the message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917480011800?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    // Reset form
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create WhatsApp message
    const message = `Hi, I'd like to book a car wash appointment.

Name: ${bookingFormData.name}
Phone: ${bookingFormData.phone}
Service: ${bookingFormData.serviceType}
Preferred Date: ${bookingFormData.preferredDate || "To be decided"}

Please confirm availability.`;

    // Encode the message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917480011800?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    // Reset form and close modal
    setBookingFormData({
      name: "",
      phone: "",
      serviceType: "Car Wash",
      preferredDate: "",
    });
    setShowBookingModal(false);
  };

  return (
    <div className="bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pb-24 bg-gradient-to-br from-primary via-primary/95 to-primary/90 relative overflow-hidden">
        <GsapContactHeroBackground className="opacity-60" />
        {/* Animated background elements */}
        <motion.div
          className="absolute top-10 right-10 w-80 h-80 bg-accent/15 rounded-full blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-60 h-60 bg-accent/10 rounded-full blur-3xl"
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        />

        <div className="section-container relative z-10">
          <motion.div
            className="bg-gradient-to-br from-white/10 via-white/5 to-accent/10 backdrop-blur-md border-2 border-white/20 rounded-3xl p-8 md:p-12 lg:p-16 text-center space-y-6 relative overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, type: "spring", stiffness: 100, damping: 15 }}
            whileHover={{ borderColor: "rgba(255, 255, 255, 0.4)", boxShadow: "0 25px 50px -12px rgba(0, 167, 157, 0.2)" }}
          >
            {/* Animated gradient overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent/20 via-transparent to-accent/10 rounded-3xl opacity-0"
              animate={{ opacity: [0, 0.5, 0], x: [-100, 100, -100] }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{ pointerEvents: 'none' }}
            />

            {/* Content */}
            <div className="relative z-10">
              <motion.div
                className="inline-block mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                <motion.div
                  className="px-6 py-3 bg-gradient-to-r from-accent/30 to-accent/20 border-2 border-accent rounded-full shadow-lg"
                  animate={{ y: [0, -5, 0], boxShadow: ["0 0 0px rgba(0, 167, 157, 0.3)", "0 10px 20px rgba(0, 167, 157, 0.4)", "0 0 0px rgba(0, 167, 157, 0.3)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-accent-foreground font-bold text-sm tracking-widest uppercase">📍 Visit Us Today</span>
                </motion.div>
              </motion.div>

              <motion.h1
                className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Visit Our Car Care Studio
                <motion.span
                  className="block mt-2"
                  style={{ color: "#00A79D" }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    textShadow: ["0 0 20px rgba(0, 167, 157, 0.5)", "0 0 40px rgba(0, 167, 157, 0.7)", "0 0 20px rgba(0, 167, 157, 0.5)"]
                  }}
                  transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
                  whileHover={{ textShadow: "0 0 30px rgba(0, 167, 157, 0.8)" }}
                >
                  in Ahmedabad
                </motion.span>
              </motion.h1>

              <motion.p
                className="text-accent-foreground/90 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Professional car detailing expertise waiting for you. Reach out through your preferred channel.
              </motion.p>

              {/* Quick Contact Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <motion.button
                  onClick={() => setShowBookingModal(true)}
                  className="px-8 py-3 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground font-bold rounded-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 justify-center shadow-lg relative overflow-hidden group"
                  whileHover={{ scale: 1.08, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20 rounded-xl"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="relative z-10">📅 Book Now</span>
                </motion.button>

                <motion.a
                  href="tel:+917480011800"
                  className="px-8 py-3 bg-gradient-to-r from-white/95 to-white/85 text-primary font-bold rounded-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 justify-center shadow-lg relative overflow-hidden group border-2 border-white/30"
                  whileHover={{ scale: 1.08, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-accent/10 rounded-xl"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <Phone className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Call Now</span>
                </motion.a>

                <motion.a
                  href="https://wa.me/917480011800?text=Hi, I'd like to connect with Kaarwash24"
                  className="px-8 py-3 bg-gradient-to-r from-green-500/95 to-green-500/85 text-white font-bold rounded-xl hover:shadow-2xl transition-all inline-flex items-center gap-2 justify-center shadow-lg relative overflow-hidden group border-2 border-green-400/30"
                  whileHover={{ scale: 1.08, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20 rounded-xl"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <MessageCircle className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">WhatsApp Chat</span>
                </motion.a>
              </motion.div>
            </div>

            {/* Animated border glow */}
            <motion.div
              className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-accent via-accent/50 to-transparent bg-clip-border opacity-0"
              animate={{ opacity: [0, 0.5, 0], backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ pointerEvents: 'none' }}
            />
          </motion.div>
        </div>
      </section>

      {/* Direct Contact Details Section */}
      <section className="section-padding bg-gradient-to-br from-white via-accent/2 to-white relative overflow-hidden">
        <GsapCommunicationBackground className="opacity-50" />
        <div className="section-container">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h2 className="text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black mb-3 sm:mb-4 px-2">Direct Contact Details</h2>
            <motion.div
              className="h-1 w-24 sm:w-32 bg-gradient-to-r from-accent to-accent/50 rounded-full mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: "auto" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            {/* Contact Cards */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              {/* Address Card */}
              <motion.div
                className="bg-white p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border-2 border-accent/30 shadow-lg hover:shadow-2xl transition-all group relative overflow-hidden"
                whileHover={{ borderColor: "rgba(0, 167, 157, 0.8)", scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full blur-3xl"
                  animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                  <motion.div
                    className="flex-shrink-0"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-12 sm:w-14 h-12 sm:h-14 bg-accent/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 sm:w-7 h-6 sm:h-7 text-accent" />
                    </div>
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-primary font-bold text-base sm:text-lg mb-2 group-hover:text-accent transition-colors">Address</h3>
                    <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
                      Kaarwash24 Studio
                      <br />
                      <span className="font-semibold text-foreground">Gota, Ahmedabad</span>
                      <br />
                      <span className="text-xs">Gujarat 380061, India</span>
                      <br />
                      <span className="text-xs text-accent font-semibold">SG Highway</span>
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Phone Card */}
              <motion.a
                href="tel:+917480011800"
                className="block bg-gradient-to-br from-accent to-accent/80 text-accent-foreground p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all group relative overflow-hidden cursor-pointer"
                whileHover={{ scale: 1.02, y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
                <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-12 sm:w-14 h-12 sm:h-14 bg-white/30 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 sm:w-7 h-6 sm:h-7" />
                    </div>
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm sm:text-base md:text-lg mb-1">Phone</h3>
                    <motion.p
                      className="text-lg sm:text-2xl font-black break-all sm:break-normal"
                      whileHover={{ scale: 1.05 }}
                    >
                      +91 74800 11800
                    </motion.p>
                    <p className="text-xs sm:text-sm opacity-90 mt-1 sm:mt-2">Mon–Sun, 9-8 PM</p>
                  </div>
                </div>
              </motion.a>

              {/* WhatsApp Card */}
              <motion.a
                href="https://wa.me/917480011800"
                className="block bg-white p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border-2 border-green-300/50 shadow-lg hover:shadow-2xl transition-all group relative overflow-hidden"
                whileHover={{ borderColor: "rgba(34, 197, 94, 0.8)", scale: 1.02, y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="absolute top-0 right-0 w-40 h-40 bg-green-500/10 rounded-full blur-3xl"
                  animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-12 sm:w-14 h-12 sm:h-14 bg-green-100/60 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-6 sm:w-7 h-6 sm:h-7 text-green-600" />
                    </div>
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-primary font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 group-hover:text-green-600 transition-colors">WhatsApp</h3>
                    <p className="text-muted-foreground mb-2 sm:mb-3 text-xs sm:text-sm">Quick responses</p>
                    <motion.button
                      className="relative overflow-hidden px-3 sm:px-4 py-2 bg-green-500 text-white rounded-lg font-semibold text-xs sm:text-sm hover:bg-green-600 transition-colors inline-flex items-center gap-2 btn-hover-effect"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="hidden sm:inline">Chat on WhatsApp</span>
                      <span className="sm:hidden">Chat</span>
                    </motion.button>
                  </div>
                </div>
              </motion.a>

              {/* Email Card */}
              <motion.a
                href="mailto:customersupport@kaarwash24.com"
                className="block bg-white p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border-2 border-purple-300/50 shadow-lg hover:shadow-2xl transition-all group relative overflow-hidden"
                whileHover={{ borderColor: "rgba(168, 85, 247, 0.8)", scale: 1.02, y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"
                  animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-12 sm:w-14 h-12 sm:h-14 bg-purple-100/60 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 sm:w-7 h-6 sm:h-7 text-purple-600" />
                    </div>
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-primary font-bold text-sm sm:text-base md:text-lg mb-1 group-hover:text-purple-600 transition-colors">Email</h3>
                    <motion.p
                      className="text-accent font-semibold hover:underline text-xs sm:text-sm break-all sm:break-normal"
                      whileHover={{ scale: 1.05 }}
                    >
                      customersupport@kaarwash24.com
                    </motion.p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">Within 24 hours</p>
                  </div>
                </div>
              </motion.a>
            </motion.div>

            {/* Contact Form Card */}
            <motion.div
              className="bg-gradient-to-br from-white via-accent/3 to-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border-2 border-accent/20 relative overflow-hidden"
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, type: "spring", stiffness: 100 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ borderColor: "rgba(0, 167, 157, 0.4)" }}
            >
              <motion.div
                className="absolute -top-20 -right-20 w-60 h-60 bg-accent/15 rounded-full blur-3xl"
                animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              />

              <div className="relative z-10">
                <motion.div
                  className="text-center mb-8"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <h2 className="text-primary text-2xl sm:text-3xl font-black mb-2">Send us a Message</h2>
                  <p className="text-muted-foreground text-sm">We'll get back to you as soon as possible</p>
                </motion.div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="group"
                  >
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                      Your Name *
                    </label>
                    <motion.input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all group-hover:border-accent/50"
                      placeholder="John Doe"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </motion.div>

                  {/* Email Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="group"
                  >
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                      Email Address *
                    </label>
                    <motion.input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all group-hover:border-accent/50"
                      placeholder="john@example.com"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </motion.div>

                  {/* Phone Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.45 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="group"
                  >
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                      Phone Number *
                    </label>
                    <motion.input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all group-hover:border-accent/50"
                      placeholder="+91 XXXXXXXXXX"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </motion.div>

                  {/* Message Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="group"
                  >
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                      Message *
                    </label>
                    <motion.textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all group-hover:border-accent/50 resize-none"
                      placeholder="Tell us about your inquiry..."
                      whileFocus={{ scale: 1.02 }}
                    />
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all relative overflow-hidden group mt-6"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.55 }}
                    viewport={{ once: false, amount: 0.3 }}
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
                      <CheckCircle className="w-5 h-5" />
                      Send Message
                    </span>
                  </motion.button>

                  {/* Response Time */}
                  <motion.p
                    className="text-xs text-muted-foreground text-center mt-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    ✓ We typically respond within 24 hours
                  </motion.p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map & Hours Section */}
      <section className="section-padding bg-gradient-to-b from-white via-primary/5 to-accent/10 relative overflow-hidden">
        <GsapLocationTimeBackground className="opacity-60" />
        <div className="section-container">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h2 className="text-primary text-2xl sm:text-3xl md:text-4xl font-black mb-4">Our Studio Location</h2>
            <motion.div
              className="h-1 w-32 bg-gradient-to-r from-accent to-accent/50 rounded-full mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Google Map */}
            <motion.div
              className="lg:col-span-2 rounded-2xl overflow-hidden shadow-xl border-2 border-accent/30 hover:border-accent/60 transition-all hover:shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ borderColor: "rgba(0, 167, 157, 0.6)" }}
            >
              <motion.iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.3533866416045!2d72.52481001496883!3d23.08419698492211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e83362678564b%3A0xe744e45d81423871!2sGota%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1645091234567"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
              />
            </motion.div>

            {/* Business Hours Card */}
            <motion.div
              className="bg-gradient-to-br from-accent via-accent/95 to-accent/90 rounded-2xl p-6 sm:p-8 shadow-xl text-accent-foreground relative overflow-hidden"
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, type: "spring", stiffness: 100 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"
                animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              />

              <div className="relative z-10 space-y-8">
                {/* Header */}
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <motion.div
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Clock className="w-5 h-5" />
                    <span className="font-semibold text-sm">Business Hours</span>
                  </motion.div>
                  <h3 className="text-2xl sm:text-3xl font-black">We're Open!</h3>
                </motion.div>

                {/* Hours */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <div className="p-4 bg-white/15 rounded-xl backdrop-blur-sm border border-white/20">
                    <div className="flex items-center justify-between mb-2">
                      <motion.span
                        className="font-semibold text-lg"
                        whileHover={{ x: 5 }}
                      >
                        Monday - Sunday
                      </motion.span>
                      <motion.div
                        className="w-3 h-3 rounded-full bg-white"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                    <motion.p
                      className="text-xl sm:text-2xl font-black tracking-wide"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      viewport={{ once: false, amount: 0.3 }}
                    >
                      9:00 AM – 8:00 PM
                    </motion.p>
                  </div>
                </motion.div>

                {/* Status */}
                <motion.div
                  className="space-y-3 pt-4 border-t border-white/20"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <motion.div
                    className="flex items-center gap-3 p-3 bg-white/10 rounded-lg"
                    whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
                  >
                    <motion.div
                      className="w-3 h-3 rounded-full bg-white"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <span className="font-semibold">Now Open</span>
                  </motion.div>

                  <motion.p
                    className="text-sm opacity-90 leading-relaxed"
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    📞 Call us now or visit our studio for premium car detailing
                  </motion.p>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  className="space-y-2 pt-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <motion.a
                    href="tel:+917480011800"
                    className="relative overflow-hidden block w-full py-3 bg-white text-accent font-bold rounded-lg text-center hover:bg-opacity-90 transition-all shadow-lg btn-hover-effect"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    📞 Call Now
                  </motion.a>

                  <motion.a
                    href="https://wa.me/917480011800"
                    className="relative overflow-hidden block w-full py-3 bg-white/20 text-accent-foreground font-bold rounded-lg text-center border-2 border-white hover:bg-white/30 transition-all btn-hover-effect"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    💬 WhatsApp
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Address Info Below Map */}
          <motion.div
            className="mt-8 p-8 bg-white rounded-2xl border-2 border-accent/20 shadow-lg hover:shadow-xl transition-all relative overflow-hidden group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: false, amount: 0.3 }}
            whileHover={{ borderColor: "rgba(0, 167, 157, 0.6)" }}
          >
            <motion.div
              className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full blur-3xl"
              animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Full Address */}
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <h4 className="text-primary font-bold text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  Full Address
                </h4>
                <motion.p
                  className="text-muted-foreground text-sm leading-relaxed"
                  whileHover={{ color: "#00A79D" }}
                >
                  Kaarwash24 Premium Detailing Studio
                  <br />
                  <span className="font-semibold text-foreground">Gota, Ahmedabad</span>
                  <br />
                  <span className="text-xs">Gujarat 380061, India</span>
                  <br />
                  <span className="text-accent font-semibold">Near Gota Circle, SG Highway</span>
                </motion.p>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <h4 className="text-primary font-bold text-lg flex items-center gap-2">
                  <Phone className="w-5 h-5 text-accent" />
                  Quick Call
                </h4>
                <motion.a
                  href="tel:+917480011800"
                  className="block text-accent font-bold text-lg hover:text-accent/80 transition-colors"
                  whileHover={{ scale: 1.05, x: 5 }}
                >
                  +91 74800 11800
                </motion.a>
                <p className="text-muted-foreground text-sm">Tap to call directly</p>
              </motion.div>

              {/* Directions */}
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <h4 className="text-primary font-bold text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  Get Directions
                </h4>
                <motion.a
                  href="https://www.google.com/maps/search/Gota,+Ahmedabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-opacity-90 transition-all shadow-md"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Open in Maps
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding bg-gradient-to-b from-accent/10 via-white to-white">
        <div className="section-container">
          <motion.div
            className="text-center mb-10 sm:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h2 className="text-primary text-2xl sm:text-3xl md:text-4xl font-black mb-3 sm:mb-4 px-2">We Serve These Areas</h2>
            <motion.div
              className="h-1 w-24 sm:w-32 bg-gradient-to-r from-accent to-accent/50 rounded-full mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: "auto" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {[
              "Gota",
              "Prahlad Nagar",
              "SG Highway",
              "Bodakdev",
              "Thaltej",
              "Navrangpura",
              "Makarba",
              "Vesu",
              "Iscon",
              "Ahmedabad",
              "Gandhinagar",
              "Viramgam",
            ].map((area, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.08, type: "spring", stiffness: 100 }}
                viewport={{ once: false, amount: 0.3 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-3 sm:p-4 md:p-5 bg-white border-2 border-accent/30 rounded-lg sm:rounded-xl text-center shadow-sm sm:shadow-md hover:shadow-lg hover:border-accent/60 transition-all group cursor-pointer"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-lg sm:rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <p className="text-foreground font-semibold group-hover:text-accent transition-colors text-xs sm:text-base md:text-lg relative z-10">
                  📍 {area}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            className="text-center text-muted-foreground mt-12 text-lg font-semibold"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            Don't see your area? <span className="text-accent font-black">Contact us</span> - we may be able to serve you!
          </motion.p>
        </div>
      </section>


      {/* Book Now Modal */}
      {showBookingModal && (
        <motion.div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setShowBookingModal(false)}
        >
          <motion.div
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
            initial={{ scale: 0.8, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 30 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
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
                onClick={() => setShowBookingModal(false)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-primary/60 hover:text-primary transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                ✕
              </motion.button>

              {/* Header */}
              <motion.div
                className="mb-6 text-center"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-3xl font-black text-primary mb-2">📅 Book Your Appointment</h2>
                <p className="text-muted-foreground text-sm">Fill in your details and we'll contact you via WhatsApp</p>
              </motion.div>

              {/* Form */}
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                {/* Name Field */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="group"
                >
                  <label htmlFor="booking-name" className="block text-sm font-semibold text-primary mb-2">
                    Your Name *
                  </label>
                  <motion.input
                    id="booking-name"
                    type="text"
                    name="name"
                    value={bookingFormData.name}
                    onChange={handleBookingInputChange}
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
                  <label htmlFor="booking-phone" className="block text-sm font-semibold text-primary mb-2">
                    Phone Number *
                  </label>
                  <motion.input
                    id="booking-phone"
                    type="tel"
                    name="phone"
                    value={bookingFormData.phone}
                    onChange={handleBookingInputChange}
                    required
                    placeholder="+91 XXXXXXXXXX"
                    className="w-full px-4 py-2.5 border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                {/* Service Type Field */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="group"
                >
                  <label htmlFor="booking-service" className="block text-sm font-semibold text-primary mb-2">
                    Service Type *
                  </label>
                  <motion.select
                    id="booking-service"
                    name="serviceType"
                    value={bookingFormData.serviceType}
                    onChange={handleBookingInputChange}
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

                {/* Preferred Date Field */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="group"
                >
                  <label htmlFor="booking-date" className="block text-sm font-semibold text-primary mb-2">
                    Preferred Date
                  </label>
                  <motion.input
                    id="booking-date"
                    type="date"
                    name="preferredDate"
                    value={bookingFormData.preferredDate}
                    onChange={handleBookingInputChange}
                    className="w-full px-4 py-2.5 border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground font-bold rounded-lg shadow-lg hover:shadow-2xl transition-all relative overflow-hidden group mt-6"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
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
                  transition={{ delay: 0.4 }}
                >
                  💬 You'll be redirected to WhatsApp to confirm your booking
                </motion.p>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-br from-primary via-primary/98 to-primary/95 text-primary-foreground py-6 md:py-8 border-t-4 border-accent relative overflow-hidden">
        {/* Animated background elements */}
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        />

        <div className="section-container relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-5 mb-6">
            {/* Brand - Compact */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F0ecdac731651420eb28fa7d1805a1410%2Fc46b313ed0f344249856f2e89e366417?format=webp&width=800&height=1200"
                alt="Kaarwash24"
                className="h-8 w-auto"
              />
              <p className="text-primary-foreground/70 text-xs leading-tight">
                Premium Detailing
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <h4 className="font-bold text-white text-sm tracking-widest mb-2 flex items-center gap-1">
                <span className="w-0.5 h-3 bg-accent rounded-full"></span>Links
              </h4>
              <ul className="space-y-1 text-xs text-primary-foreground/70">
                <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
                <li><Link to="/services" className="hover:text-accent transition-colors">Services</Link></li>
                <li><Link to="/franchise" className="hover:text-accent transition-colors">Franchise</Link></li>
                <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <h4 className="font-bold text-white text-sm tracking-widest mb-2 flex items-center gap-1">
                <span className="w-0.5 h-3 bg-accent rounded-full"></span>Contact
              </h4>
              <ul className="space-y-1 text-xs text-primary-foreground/70">
                <li><a href="tel:+917480011800" className="hover:text-accent transition-colors">+91 74800 11800</a></li>
                <li><a href="mailto:info@kaarwash24.com" className="hover:text-accent transition-colors">info@kaarwash24.com</a></li>
                <li className="text-primary-foreground/60">9 AM – 8 PM</li>
              </ul>
            </motion.div>

            {/* Social */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <h4 className="font-bold text-white text-sm tracking-widest mb-3 flex items-center gap-1">
                <span className="w-0.5 h-3 bg-accent rounded-full"></span>Follow Us
              </h4>
              <div className="flex gap-4">
                {[
                  { name: "Instagram", href: "https://share.google/jBg4bUBFmpQtG8Byb", icon: Instagram },
                  { name: "Facebook", href: "https://share.google/Peohv8YzvM6vxww1f", icon: Facebook },
                  { name: "YouTube", href: "https://share.google/J9TqQcLHVoHxz87eG", icon: Youtube }
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    aria-label={`Visit our ${social.name} page`}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                    whileHover={{ x: 3, scale: 1.2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Service Areas */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <h4 className="font-bold text-white text-sm tracking-widest mb-2 flex items-center gap-1">
                <span className="w-0.5 h-3 bg-accent rounded-full"></span>Service Areas
              </h4>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                {["Gota", "Prahlad Nagar", "SG Highway", "Bodakdev", "Thaltej", "Navrangpura"].map((area, idx) => (
                  <p key={idx} className="text-xs text-primary-foreground/70 hover:text-accent transition-colors cursor-pointer whitespace-nowrap overflow-hidden text-ellipsis">
                    📍 {area}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Divider with gradient */}
          <motion.div
            className="h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent my-3"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
          />

          {/* Bottom Credit */}
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between text-center md:text-left text-xs text-primary-foreground/50"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <p>© 2024 Kaarwash24 • Premium Car Detailing</p>
            <div className="flex items-center gap-1 text-accent text-xs mt-1 md:mt-0">
              <span className="w-1 h-1 bg-accent rounded-full"></span>
              Built for Excellence
              <span className="w-1 h-1 bg-accent rounded-full"></span>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
