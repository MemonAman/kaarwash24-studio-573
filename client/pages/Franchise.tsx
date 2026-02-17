import { useState } from "react";
import { Link } from "react-router-dom";
import { TrendingUp, Target, Zap, Users, User, Layers, BarChart3, Instagram, Facebook, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import { AnimatedCard, AnimatedIconHover } from "@/components/animated";
import GsapFranchiseHeroBackground from "@/components/GsapFranchiseHeroBackground";
import GsapSmartInvestmentBackground from "@/components/GsapSmartInvestmentBackground";
import GsapSupplyChainBackground from "@/components/GsapSupplyChainBackground";
import GsapInvestmentBackground from "@/components/GsapInvestmentBackground";
import GsapRevenueBackground from "@/components/GsapRevenueBackground";
import GsapLocationBackground from "@/components/GsapLocationBackground";
import GsapTechnologyBackground from "@/components/GsapTechnologyBackground";
import GsapMarketingBackground from "@/components/GsapMarketingBackground";
import GsapPartnershipBackground from "@/components/GsapPartnershipBackground";
import WordFlickAnimation from "@/components/WordFlickAnimation";

export default function Franchise() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    budget: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create WhatsApp message with franchise inquiry details
    const message = `Hi, I'm interested in the Kaarwash24 franchise opportunity.

Name: ${formData.name}
Phone: ${formData.phone}
City: ${formData.city}
Investment Budget: ${formData.budget}

Please provide more details about the partnership program. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    // Franchise-specific WhatsApp number
    const whatsappUrl = `https://wa.me/917480033800?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    // Reset form
    setFormData({ name: "", phone: "", city: "", budget: "" });
  };

  const investmentBreakdown = [
    { item: "Franchise Fee", amount: "₹2,50,000" },
    { item: "Equipment & Setup", amount: "₹5,00,000" },
    { item: "Inventory & Products", amount: "₹2,00,000" },
    { item: "Branding & Signage", amount: "₹1,25,000" },
    { item: "Working Capital", amount: "₹1,50,000" },
    { item: "Total Investment", amount: "₹12,25,000", highlight: true },
  ];

  const benefits = [
    {
      title: "The Passive Partner",
      description:
        "You are a silent partner. We handle hiring, training, and daily management.",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fe1990c603933489bb0bc69bfa287620c%2F30d136b86efb41379dd1e7969fc89735?format=webp&width=800&height=1200",
    },
    {
      title: "Centralized Command",
      description:
        "Benefit from our bulk buying power for Italian chemicals (Mafra/Labocosmetica) and expert staff swapping across locations.",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fe1990c603933489bb0bc69bfa287620c%2Fff195a9de7e54059b9f8c39fcbc5b6b7?format=webp&width=800&height=1200",
    },
    {
      title: "Data-Driven ROI",
      description:
        "Get a real-time dashboard to view sales, KPIs, and average ticket values (ATV) of ₹450+",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fe1990c603933489bb0bc69bfa287620c%2F87505c2660b54504886b5856da5487b2?format=webp&width=800&height=1200",
    },
  ];

  return (
    <div className="bg-white">
      <Header />

      {/* Hero Section */}
      <section className="w-full pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-24 bg-gradient-to-b from-primary/5 to-white relative overflow-hidden">
        <GsapFranchiseHeroBackground className="opacity-80" />
        <div className="section-container">
          <motion.div
            className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-primary text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight sm:leading-snug"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Own a Premium Car Detailing Studio{" "}
              <motion.span
                className="text-accent block sm:inline"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                with Zero Operational Hassle
              </motion.span>
            </motion.h1>

            {/* Word Flick Animation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <WordFlickAnimation
                words={[
                  "Profitable Business",
                  "Passive Income",
                  "Complete Support",
                  "Proven Model",
                  "Zero Hassle"
                ]}
                speed={80}
                skipDelay={20}
                textColor="text-black"
                className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-black leading-snug"
              />
            </motion.div>

            <motion.p
              className="text-base sm:text-lg text-muted-foreground px-2 sm:px-0 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Join the Kaarwash24 family and build a profitable business with our
              proven <span className="text-accent font-semibold">FOCO (Franchise Owned, Company Operated)</span> model
            </motion.p>
            <motion.a
              href="#form"
              className="btn-accent inline-block w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 min-h-[44px] sm:min-h-[48px] text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 167, 157, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              Download Franchise Brochure
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Why Kaarwash24 */}
      <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32 relative overflow-hidden">
        <GsapSmartInvestmentBackground className="opacity-80" />
        {/* Decorative background elements */}
        <motion.div
          className="absolute top-10 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl opacity-50"
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-accent/15 rounded-full blur-2xl opacity-40"
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        />

        <div className="section-container relative z-10">
          {/* Animated badge */}
          <motion.div
            className="flex justify-center mb-6 sm:mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-accent/15 to-accent/10 border-2 border-accent/40 rounded-full hover:border-accent/70 transition-all duration-300">
              <motion.span
                className="w-2 h-2 bg-accent rounded-full"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-xs sm:text-sm font-bold text-accent tracking-widest uppercase">✨ Smart Investment Opportunity</span>
              <motion.span
                className="w-2 h-2 bg-accent rounded-full"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
              />
            </div>
          </motion.div>

          {/* Main heading with animated elements */}
          <motion.div
            className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* Animated decorative line above */}
            <motion.div
              className="flex items-center justify-center gap-4 px-2"
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "auto" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.div
                className="h-1 flex-1 bg-gradient-to-r from-transparent to-accent rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="text-accent text-lg sm:text-2xl flex-shrink-0"
              >
                ✦
              </motion.div>
              <motion.div
                className="h-1 flex-1 bg-gradient-to-l from-transparent to-accent rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
              />
            </motion.div>

            {/* Main heading with gradient text */}
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight px-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              {/* First part - dark text */}
              <span className="text-primary">Why </span>
              {/* Brand name with gradient */}
              <motion.span
                className="relative inline-block"
                whileHover={{ scale: 1.05 }}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-accent via-accent/80 to-accent/60 bg-clip-text text-transparent blur-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="relative bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">
                  Kaarwash24
                </span>
              </motion.span>
              {/* Rest of text */}
              <span className="text-primary"> is a </span>
              {/* Smart Investment - highlighted */}
              <motion.span
                className="relative inline-block mx-1 sm:mx-2"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="absolute -inset-2 sm:-inset-3 bg-gradient-to-r from-accent/30 to-accent/20 rounded-2xl blur-xl opacity-40 group-hover:opacity-100 transition-opacity"
                  animate={{ rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <span className="relative inline-block px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-b from-accent/8 to-accent/5 rounded-2xl border-2 border-accent/50 hover:border-accent/80 transition-all text-primary font-black text-lg sm:text-xl group-hover:shadow-lg group-hover:shadow-accent/20">
                  Smart Investment
                </span>
              </motion.span>
            </motion.h2>

            {/* Subtext with animation */}
            <motion.p
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              Discover why entrepreneurs across India are choosing to partner with us for{" "}
              <span className="text-accent font-semibold">proven profitability</span> and{" "}
              <span className="text-accent font-semibold">zero operational stress</span>
            </motion.p>

            {/* Animated decorative line below */}
            <motion.div
              className="flex items-center justify-center gap-4 px-2 pt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.div
                className="h-1 w-12 bg-gradient-to-r from-transparent to-accent rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: false, amount: 0.3 }}
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-accent text-sm sm:text-base font-bold"
              >
                ↓
              </motion.div>
              <motion.div
                className="h-1 w-12 bg-gradient-to-l from-transparent to-accent rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: false, amount: 0.3 }}
              />
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: idx * 0.15, type: "spring", stiffness: 100, damping: 15 }}
                viewport={{ once: false, amount: 0.3 }}
                whileHover={{ y: -15, scale: 1.03 }}
              >
                <div className="relative h-full group overflow-hidden rounded-2xl">
                  {/* Animated gradient background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-accent/10 via-accent/5 to-primary/10"
                    animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                    transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
                  />

                  {/* Animated border glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-accent via-accent/30 to-transparent bg-clip-border opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  {/* Floating background orb */}
                  <motion.div
                    className="absolute -top-20 -right-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />

                  {/* Card content */}
                  <div className="relative z-10 p-6 sm:p-8 md:p-10 bg-white/80 backdrop-blur-sm border-2 border-white/50 rounded-2xl h-full shadow-lg hover:shadow-2xl transition-all duration-300">
                    {/* Icon container with animated badge */}
                    <motion.div
                      className="relative mb-6 inline-block"
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Animated icon background badge */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-accent/30 to-accent/10 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      />

                      {/* Icon wrapper with gradient bg */}
                      <div className="relative z-20 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center border-2 border-accent/30 group-hover:border-accent/60 transition-all duration-300 group-hover:shadow-lg">
                        <motion.img
                          src={benefit.image}
                          alt={benefit.title}
                          className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                        />
                      </div>
                    </motion.div>

                    {/* Title with animated underline */}
                    <div className="mb-4 relative inline-block">
                      <h3 className="text-primary text-lg sm:text-xl md:text-2xl font-black leading-tight">
                        {benefit.title}
                      </h3>
                      <motion.div
                        className="absolute -bottom-2 left-0 h-1.5 bg-gradient-to-r from-accent via-accent to-accent/50 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        whileHover={{ width: "120%" }}
                        transition={{ duration: 0.8, delay: 0.2 + idx * 0.1 }}
                        viewport={{ once: false, amount: 0.3 }}
                      />
                    </div>

                    {/* Description text */}
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mt-4 group-hover:text-foreground transition-colors duration-300">
                      {benefit.description}
                    </p>

                    {/* Decorative elements */}
                    <motion.div
                      className="absolute bottom-0 right-0 w-24 h-24 bg-accent/10 rounded-full blur-2xl opacity-0 group-hover:opacity-50 transition-opacity"
                      animate={{ y: [20, -20, 20] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />

                    {/* Hover indicator line */}
                    <motion.div
                      className="absolute top-0 left-0 h-1 bg-gradient-to-r from-accent via-accent/50 to-transparent rounded-full"
                      initial={{ width: 0 }}
                      whileHover={{ width: "40%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOCO Model */}
      <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32 bg-primary/5 relative overflow-hidden">
        <GsapSupplyChainBackground className="opacity-70" />
        <div className="section-container">
          <motion.div
            className="max-w-3xl mx-auto text-center relative z-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.div
              className="w-full"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              {/* Decorative Top Elements */}
              <motion.div
                className="flex justify-center gap-2 mb-6"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="w-2.5 h-2.5 bg-accent rounded-full"
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="w-2.5 h-2.5 bg-accent/60 rounded-full"
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                />
                <motion.div
                  className="w-2.5 h-2.5 bg-accent/30 rounded-full"
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                />
              </motion.div>

              {/* Animated Decorative Lines */}
              <motion.div
                className="flex items-center justify-center gap-4 mb-5"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="h-1 flex-1 max-w-xs bg-gradient-to-r from-transparent via-accent/50 to-accent rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewport={{ once: false, amount: 0.3 }}
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="text-accent text-xl flex-shrink-0"
                >
                  ⚙️
                </motion.div>
                <motion.div
                  className="h-1 flex-1 max-w-xs bg-gradient-to-l from-transparent via-accent/50 to-accent rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewport={{ once: false, amount: 0.3 }}
                />
              </motion.div>

              {/* Main Heading with Glow Effect */}
              <motion.div
                className="relative inline-block w-full mb-4"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4, type: "spring", stiffness: 100 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                {/* Glowing background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-accent/20 via-accent/15 to-transparent rounded-3xl blur-2xl opacity-40 -z-10"
                  animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.6, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                <h3 className="text-primary text-center text-3xl sm:text-4xl md:text-5xl font-black">
                  What We
                  <motion.span
                    className="block sm:inline text-accent ml-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.6, type: "spring" }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    Provide:
                  </motion.span>
                </h3>
              </motion.div>

              {/* Animated Underline */}
              <motion.div
                className="flex justify-center mb-10 sm:mb-12"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="h-1.5 bg-gradient-to-r from-accent via-accent/60 to-accent/30 rounded-full relative overflow-hidden"
                  initial={{ width: 0 }}
                  whileInView={{ width: 180 }}
                  transition={{ duration: 1, delay: 0.6 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                    animate={{ x: [-180, 180] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 w-full">
                {[
                  {
                    title: "Site Selection & Setup",
                    description: "Site selection and studio setup assistance.",
                    image: "https://cdn.builder.io/api/v1/image/assets%2Fe1990c603933489bb0bc69bfa287620c%2F90d32c83de014ef2b999c923daffe229?format=webp&width=800&height=1200"
                  },
                  {
                    title: "Training & Supply Chain",
                    description: "Comprehensive technician training and supply chain for professional-grade chemicals.",
                    image: "https://cdn.builder.io/api/v1/image/assets%2Fe1990c603933489bb0bc69bfa287620c%2F83f1dc7d64fe47c5b57c15b8ba935f78?format=webp&width=800&height=1200"
                  },
                  {
                    title: "Marketing & SEO Support",
                    description: "Marketing and SEO support to drive local footfall.",
                    image: "https://cdn.builder.io/api/v1/image/assets%2Fe1990c603933489bb0bc69bfa287620c%2F6daded87287e499ba96e8887c7580804?format=webp&width=800&height=1200"
                  }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 40, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.3 + idx * 0.15, type: "spring", stiffness: 100, damping: 15 }}
                    viewport={{ once: false, amount: 0.3 }}
                    whileHover={{ y: -12, scale: 1.03 }}
                  >
                    <div className="relative h-full group overflow-hidden">
                      {/* Animated background gradient */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-accent/5 via-white to-accent/3 rounded-2xl"
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      />

                      {/* Glow effect on hover */}
                      <motion.div
                        className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-accent/30 to-accent/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />

                      {/* Main card */}
                      <div className="relative z-10 bg-white/95 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border-2 border-accent/40 group-hover:border-accent/80 transition-all duration-300 h-full shadow-md hover:shadow-2xl flex flex-col">
                        {/* Icon container */}
                        <motion.div
                          className="mb-6 relative inline-block"
                          whileHover={{ scale: 1.2, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300, damping: 10 }}
                        >
                          {/* Icon background glow */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-accent/40 to-accent/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                          />

                          {/* Icon badge */}
                          <div className="relative z-20 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-accent/25 to-accent/10 rounded-2xl flex items-center justify-center border-2 border-accent/40 group-hover:border-accent/70 transition-all duration-300">
                            <motion.img
                              src={item.image}
                              alt={item.title}
                              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                              animate={{ y: [0, -8, 0], scale: [1, 1.15, 1] }}
                              transition={{ duration: 2.5, repeat: Infinity, delay: idx * 0.3 }}
                            />
                          </div>
                        </motion.div>

                        {/* Content */}
                        <div className="flex-1 flex flex-col">
                          {/* Title with underline */}
                          <div className="mb-3 relative inline-block">
                            <h4 className="text-primary font-black text-lg sm:text-xl md:text-2xl leading-tight">
                              {item.title}
                            </h4>
                            <motion.div
                              className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-accent via-accent/60 to-transparent rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: "100%" }}
                              whileHover={{ width: "110%" }}
                              transition={{ duration: 0.8, delay: 0.3 + idx * 0.1 }}
                              viewport={{ once: false, amount: 0.3 }}
                            />
                          </div>

                          {/* Description */}
                          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mt-4 flex-1 group-hover:text-foreground transition-colors duration-300">
                            {item.description}
                          </p>
                        </div>

                        {/* Bottom accent line */}
                        <motion.div
                          className="h-1.5 bg-gradient-to-r from-accent via-accent/70 to-accent/30 rounded-full mt-6 sm:mt-8"
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          viewport={{ once: false, amount: 0.3 }}
                          animate={{ boxShadow: ["0 0 0 0 rgba(0, 167, 157, 0)", "0 0 8px 0 rgba(0, 167, 157, 0.4)", "0 0 0 0 rgba(0, 167, 157, 0)"] }}
                          whileHover={{ boxShadow: "0 0 12px rgba(0, 167, 157, 0.6)" }}
                          transition={{
                            duration: 1,
                            delay: 0.5 + idx * 0.1,
                            repeat: Infinity,
                            boxShadow: {
                              duration: 2,
                              repeat: Infinity
                            }
                          }}
                        />

                        {/* Corner accent dots */}
                        <motion.div
                          className="absolute top-3 right-3 w-1.5 h-1.5 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.2 }}
                        />
                        <motion.div
                          className="absolute bottom-3 left-3 w-1 h-1 bg-accent/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.2 + 0.3 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Investment Breakdown */}
      <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32 relative overflow-hidden">
        <GsapInvestmentBackground className="opacity-80" />
        <div className="section-container">
          <motion.div
            className="max-w-5xl mx-auto text-center mb-10 sm:mb-14 md:mb-16 px-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.h2
              className="text-primary text-center text-3xl sm:text-4xl md:text-5xl mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              Investment Breakdown
            </motion.h2>

            <motion.h3
              className="text-accent font-black text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              Transparent Setup. Fast ROI.
            </motion.h3>

            <motion.p
              className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              The Flagship Studio
            </motion.p>

            <motion.div
              className="inline-block px-3 sm:px-6 py-2 sm:py-3 md:py-4 bg-accent text-accent-foreground rounded-lg font-bold text-xs sm:text-base md:text-lg mb-4 sm:mb-6 md:mb-8 whitespace-normal"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              Total Project Cost: ₹12.25L (All-inclusive)
            </motion.div>
          </motion.div>

          <motion.div
            className="max-w-4xl mx-auto px-2 sm:px-0"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <div className="space-y-2 sm:space-y-3">
              {[
                {
                  title: "Franchise Fee",
                  amount: "₹2,00,000",
                  description: "License, SOPs, Tech"
                },
                {
                  title: "Machinery",
                  amount: "₹3,25,000",
                  description: "IPC pumps, Steam cleaners"
                },
                {
                  title: "Infrastructure",
                  amount: "₹3,50,000",
                  description: "Civil, Tiling, Lounge, Branding"
                },
                {
                  title: "Initial Stock",
                  amount: "₹1,00,000",
                  description: "Premium chemicals"
                },
                {
                  title: "Deposits/Working Capital",
                  amount: "₹2,50,000",
                  description: "Lease, License, Runway"
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl border-l-4 border-l-accent shadow-sm hover:shadow-md transition-all"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  whileHover={{ x: 10, boxShadow: "0 20px 40px -10px rgba(0, 167, 157, 0.2)" }}
                >
                  <div className="flex items-start sm:items-center justify-between gap-2 sm:gap-3 mb-2 flex-wrap sm:flex-nowrap">
                    <motion.h4
                      className="text-primary font-bold text-xs sm:text-sm md:text-base flex-1 sm:flex-none"
                      whileHover={{ color: "#00A79D" }}
                    >
                      {item.title}
                    </motion.h4>
                    <motion.span
                      className="text-accent font-black text-xs sm:text-base md:text-lg whitespace-nowrap"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                      viewport={{ once: false, amount: 0.3 }}
                    >
                      {item.amount}
                    </motion.span>
                  </div>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-tight">{item.description}</p>
                  <motion.div
                    className="h-0.5 sm:h-1 bg-gradient-to-r from-accent to-accent/30 rounded-full mt-2 sm:mt-3"
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 0.8, delay: 0.5 + idx * 0.1 }}
                    viewport={{ once: false, amount: 0.3 }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Revenue & Profitability */}
      <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32 bg-gradient-to-br from-white via-accent/2 to-white relative overflow-hidden">
        <GsapRevenueBackground className="opacity-60" />
        <div className="section-container">
          <motion.div
            className="max-w-4xl mx-auto text-center mb-16 sm:mb-20 md:mb-24 px-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.h2
              className="text-primary text-center text-4xl sm:text-5xl md:text-6xl font-black mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              Revenue & Profitability
            </motion.h2>

            <motion.div
              className="flex items-center justify-center gap-4 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.div className="h-1 flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-accent rounded-full" />
              <h3 className="text-accent font-black text-2xl sm:text-3xl md:text-4xl whitespace-nowrap">
                30% Annual ROI
              </h3>
              <motion.div className="h-1 flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-accent rounded-full" />
            </motion.div>

            <motion.p
              className="text-base sm:text-lg text-muted-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              The Bottom Line
            </motion.p>
          </motion.div>

          <motion.div
            className="max-w-5xl mx-auto px-2 sm:px-0 space-y-8 sm:space-y-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* Two Column Layout for P&L and ROI */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              {/* P&L Section */}
              <motion.div
                className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl border-2 border-primary/15 shadow-sm hover:shadow-md transition-all"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
                  <motion.h4
                    className="text-primary font-black text-lg sm:text-2xl"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    Monthly P&L
                  </motion.h4>
                  <motion.span
                    className="text-accent font-bold text-xs sm:text-sm tracking-widest uppercase"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    Conservative
                  </motion.span>
                </div>

                <div className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
                  {[
                    { label: "Est. Revenue", value: "₹1,39,500", textColor: "text-foreground" },
                    { label: "Total OpEx", detail: "Managed by us", value: "- ₹1,08,000", textColor: "text-red-600" },
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="space-y-1"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                      viewport={{ once: false, amount: 0.3 }}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
                        <span className="text-foreground font-semibold text-xs sm:text-base">{item.label}</span>
                        <motion.span
                          className={`font-black text-sm sm:text-lg md:text-xl ${item.textColor} whitespace-nowrap`}
                          initial={{ opacity: 0, scale: 0.5 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ type: "spring", stiffness: 200, delay: 0.45 + idx * 0.1 }}
                          viewport={{ once: false, amount: 0.3 }}
                        >
                          {item.value}
                        </motion.span>
                      </div>
                      {item.detail && (
                        <p className="text-muted-foreground text-xs">{item.detail}</p>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Annual Net Profit Box */}
                <motion.div
                  className="bg-gradient-to-r from-accent to-accent/90 text-accent-foreground p-4 sm:p-6 rounded-lg sm:rounded-xl text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.65 }}
                  viewport={{ once: false, amount: 0.3 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-xs sm:text-sm font-semibold opacity-90 mb-1 sm:mb-2">Annual Net Profit</p>
                  <motion.p
                    className="font-black text-2xl sm:text-3xl"
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.7 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    ₹3.8L - ₹5.5L
                  </motion.p>
                </motion.div>
              </motion.div>

              {/* ROI Period Section */}
              <motion.div
                className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl border-2 border-primary/15 shadow-sm hover:shadow-md transition-all relative overflow-hidden"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                {/* Dollar icon watermark */}
                <motion.div
                  className="absolute top-0 right-2 sm:right-3 text-primary/10 text-3xl sm:text-5xl font-black"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  $
                </motion.div>

                <motion.h4
                  className="text-primary font-black text-lg sm:text-xl mb-3 relative z-10"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  ROI Period
                </motion.h4>

                <div className="relative z-10">
                  <motion.div
                    className="mb-2"
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 150, delay: 0.5 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    <p className="font-black text-2xl sm:text-3xl md:text-4xl text-primary leading-tight">
                      32-36
                    </p>
                    <p className="font-black text-sm sm:text-base md:text-lg text-accent mt-0.5">Months</p>
                  </motion.div>

                  <motion.div
                    className="flex items-center gap-2 mt-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.55 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    <motion.div
                      className="w-2 h-2 bg-accent rounded-full"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <p className="text-xs sm:text-sm text-muted-foreground font-semibold">
                      Passive Model
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Upsell Strategy */}
            <motion.div
              className="bg-blue-50/80 p-6 md:p-8 rounded-xl border-2 border-blue-200/50 shadow-sm hover:shadow-md transition-all max-w-2xl"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.div
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.span
                  className="text-2xl flex-shrink-0 mt-1"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  💡
                </motion.span>
                <div>
                  <h4 className="text-primary font-black text-lg mb-3">Upsell Strategy</h4>
                  <motion.p
                    className="text-foreground font-medium text-sm leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    Selling just{" "}
                    <motion.span
                      className="font-bold text-accent"
                      whileHover={{ scale: 1.05 }}
                    >
                      two 5-Year Ceramic packages (₹15k–₹20k)
                    </motion.span>
                    {" "}covers your entire monthly rent.
                  </motion.p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Site Selection & Blueprint Section */}
      <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32 bg-gradient-to-br from-accent/5 via-white to-primary/3 relative overflow-hidden">
        <GsapLocationBackground className="opacity-70" />
        <div className="section-container">
          <motion.div
            className="max-w-5xl mx-auto px-2 sm:px-0 space-y-10 sm:space-y-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* Header with Decorations */}
            <motion.div
              className="text-center space-y-4 px-2 sm:px-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              {/* Decorative Badge */}
              <motion.div
                className="inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <div className="px-4 py-2 bg-accent/15 border-2 border-accent rounded-full">
                  <span className="text-accent font-bold text-xs sm:text-sm tracking-widest uppercase">✨ Strategic Selection</span>
                </div>
              </motion.div>

              {/* Main Heading with Animation */}
              <motion.div
                className="relative inline-block w-full"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.h2
                  className="text-primary text-3xl sm:text-4xl md:text-5xl font-black leading-tight sm:leading-snug"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  We Help You Find the{" "}
                  <motion.span
                    className="relative inline-block text-accent block sm:inline"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    Perfect Location
                    {/* Animated Underline */}
                    <motion.div
                      className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-accent via-accent to-accent/60 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      viewport={{ once: false, amount: 0.3 }}
                    />
                  </motion.span>
                </motion.h2>
              </motion.div>

              {/* Decorative Bottom Line */}
              <motion.div
                className="flex justify-center items-center gap-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="h-1 w-8 sm:w-12 bg-gradient-to-r from-transparent to-accent rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "auto" }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: false, amount: 0.3 }}
                />
                <motion.span
                  className="text-accent font-bold text-lg sm:text-xl"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  viewport={{ once: false, amount: 0.3 }}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  whileHover={{ rotate: [0, 10, -10, 0] }}
                >
                  🎯
                </motion.span>
                <motion.div
                  className="h-1 w-8 sm:w-12 bg-gradient-to-l from-transparent to-accent rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "auto" }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: false, amount: 0.3 }}
                />
              </motion.div>
            </motion.div>

            {/* Main Content Box */}
            <motion.div
              className="bg-white p-6 sm:p-8 md:p-12 lg:p-14 rounded-2xl border-2 border-accent/30 shadow-lg hover:shadow-xl transition-all"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ borderColor: "rgba(0, 167, 157, 0.6)" }}
            >
              <div className="space-y-8">
                {/* Scientific Approach */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="p-6 bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl border-l-4 border-accent"
                >
                  <h3 className="text-primary font-bold text-xl mb-3 flex items-center gap-2">
                    <span className="text-accent text-2xl">🎯</span>
                    Our Expansion Strategy
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    Our expansion is scientifically guided by a <motion.span
                      className="font-black text-accent"
                      whileHover={{ scale: 1.1 }}
                    >80-point site selection matrix</motion.span>. This comprehensive framework ensures every location meets our strict criteria for success.
                  </p>
                </motion.div>

                {/* Return Route Strategy */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="p-6 bg-gradient-to-r from-blue-50/60 to-blue-50/30 rounded-xl border-l-4 border-blue-500"
                >
                  <h3 className="text-primary font-bold text-xl mb-3 flex items-center gap-2">
                    <span className="text-2xl">🛣️</span>
                    The "Return Route" Strategy
                  </h3>
                  <div className="space-y-3 text-foreground leading-relaxed">
                    <p>
                      We strategically target sites on the <motion.span
                        className="font-bold text-blue-600"
                        whileHover={{ scale: 1.05 }}
                      >commute home</motion.span>, adjacent to high-density residential societies.
                    </p>
                    <p className="text-sm italic text-muted-foreground">
                      Perfect examples: South Bopal or Science City Road areas where commuters naturally pass on their way home.
                    </p>
                  </div>
                </motion.div>

                {/* Physical Requirements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="p-6 bg-gradient-to-r from-green-50/60 to-green-50/30 rounded-xl border-l-4 border-green-500"
                >
                  <h3 className="text-primary font-bold text-xl mb-4 flex items-center gap-2">
                    <span className="text-2xl">🏗️</span>
                    Physical Requirements
                  </h3>
                  <ul className="space-y-3">
                    {[
                      {
                        requirement: "Minimum Capacity",
                        detail: "2-Bay facility for simultaneous vehicle servicing"
                      },
                      {
                        requirement: "Electrical Supply",
                        detail: "3-phase electricity required for equipment"
                      },
                      {
                        requirement: "Rent Cap",
                        detail: "₹45,000/month maximum to protect your margins and ensure profitability"
                      }
                    ].map((item, idx) => (
                      <motion.li
                        key={idx}
                        className="flex gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                        viewport={{ once: false, amount: 0.3 }}
                      >
                        <span className="text-green-600 font-bold text-xl flex-shrink-0">✓</span>
                        <div>
                          <p className="font-semibold text-foreground">{item.requirement}</p>
                          <p className="text-sm text-muted-foreground">{item.detail}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32 bg-gradient-to-br from-blue-50/40 via-white to-cyan-50/30 relative overflow-hidden">
        <GsapTechnologyBackground className="opacity-80" />
        <div className="section-container relative z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-10 sm:mb-14 md:mb-16 space-y-4 px-2 sm:px-0"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.div
              className="inline-block"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <div className="px-4 py-2 bg-blue-100/60 border-2 border-blue-400 rounded-full">
                <span className="text-blue-700 font-bold text-xs sm:text-sm tracking-widest uppercase">🔧 Technology</span>
              </div>
            </motion.div>

            <motion.h2
              className="text-primary text-3xl sm:text-4xl md:text-5xl font-black leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              Powered by{" "}
              <motion.span
                className="relative inline-block text-transparent bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text block sm:inline"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                World-Class Technology
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: false, amount: 0.3 }}
                />
              </motion.span>
            </motion.h2>

            <motion.p
              className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2 sm:px-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              We don't just wash; we restore using industrial-grade equipment and premium products
            </motion.p>
          </motion.div>

          {/* Content Cards */}
          <div className="space-y-6 sm:space-y-8 max-w-5xl mx-auto px-2 sm:px-0">
            {/* Machines Card */}
            <motion.div
              className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border-2 border-blue-300/50 shadow-lg hover:shadow-2xl transition-all overflow-hidden relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ borderColor: "rgba(59, 130, 246, 0.8)", scale: 1.02 }}
            >
              <motion.div
                className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl"
                animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <div className="relative z-10 space-y-4">
                <motion.div
                  className="inline-flex items-center gap-3 px-4 py-2 bg-blue-100/60 rounded-lg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <span className="text-2xl">⚙️</span>
                  <h3 className="text-primary font-bold text-xl">Industrial Machines</h3>
                </motion.div>

                <motion.div
                  className="p-4 bg-blue-50/60 rounded-lg border-l-4 border-blue-500"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: false, amount: 0.3 }}
                  whileHover={{ backgroundColor: "rgba(226, 232, 240, 1)" }}
                >
                  <p className="text-foreground font-semibold">
                    Italian IPC Portotecnica 190-bar high-pressure pumps
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Professional-grade equipment trusted by detailing studios worldwide
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Chemicals Card */}
            <motion.div
              className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border-2 border-purple-300/50 shadow-lg hover:shadow-2xl transition-all overflow-hidden relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ borderColor: "rgba(168, 85, 247, 0.8)", scale: 1.02 }}
            >
              <motion.div
                className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl"
                animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <div className="relative z-10 space-y-4">
                <motion.div
                  className="inline-flex items-center gap-3 px-4 py-2 bg-purple-100/60 rounded-lg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <span className="text-2xl">🧪</span>
                  <h3 className="text-primary font-bold text-xl">Premium Chemicals</h3>
                </motion.div>

                <motion.div
                  className="space-y-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  {[
                    { brand: "Mafra", desc: "Premium Italian detailing solutions" },
                    { brand: "Labocosmetica", desc: "Italian cosmetics for your car" }
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="p-3 bg-purple-50/60 rounded-lg border-l-4 border-purple-500"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.55 + idx * 0.1 }}
                      viewport={{ once: false, amount: 0.3 }}
                      whileHover={{ backgroundColor: "rgba(243, 232, 255, 1)", x: 5 }}
                    >
                      <p className="text-foreground font-semibold">{item.brand}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            {/* Specialty Tools Card */}
            <motion.div
              className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border-2 border-green-300/50 shadow-lg hover:shadow-2xl transition-all overflow-hidden relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ borderColor: "rgba(34, 197, 94, 0.8)", scale: 1.02 }}
            >
              <motion.div
                className="absolute top-0 right-0 w-40 h-40 bg-green-500/10 rounded-full blur-2xl"
                animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              />

              <div className="relative z-10 space-y-4">
                <motion.div
                  className="inline-flex items-center gap-3 px-4 py-2 bg-green-100/60 rounded-lg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <span className="text-2xl">🛠️</span>
                  <h3 className="text-primary font-bold text-xl">Specialty Tools</h3>
                </motion.div>

                <motion.div
                  className="p-4 bg-green-50/60 rounded-lg border-l-4 border-green-500"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.65 }}
                  viewport={{ once: false, amount: 0.3 }}
                  whileHover={{ backgroundColor: "rgba(240, 253, 244, 1)" }}
                >
                  <p className="text-foreground font-semibold mb-2">Advanced Equipment Suite</p>
                  <ul className="space-y-2">
                    {[
                      "Underbody lances for thorough undercarriage cleaning",
                      "Steam upholstery cleaners for interior detailing",
                      "Professional tools that local washes don't have"
                    ].map((tool, idx) => (
                      <motion.li
                        key={idx}
                        className="flex gap-2 text-sm text-muted-foreground"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.7 + idx * 0.08 }}
                        viewport={{ once: false, amount: 0.3 }}
                      >
                        <span className="text-green-600 font-bold flex-shrink-0">✓</span>
                        <span>{tool}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Marketing & Traffic Section */}
          <motion.div
            className="mt-16 space-y-8 relative overflow-hidden py-12 px-4 rounded-3xl bg-gradient-to-br from-orange-50/30 via-white to-red-50/10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <GsapMarketingBackground className="opacity-80" />
            {/* Section Header */}
            <div className="text-center space-y-4 relative z-10">
              <motion.h3
                className="text-primary text-2xl md:text-3xl font-black"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                How We Drive Your Traffic
              </motion.h3>

              <motion.div
                className="inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <div className="px-4 py-2 bg-orange-100/60 border-2 border-orange-400 rounded-full">
                  <span className="text-orange-700 font-bold text-sm tracking-widest uppercase">🚀 Marketing</span>
                </div>
              </motion.div>
            </div>

            {/* Main Card */}
            <motion.div
              className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border-2 border-orange-300/50 shadow-lg hover:shadow-2xl transition-all overflow-hidden relative"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ borderColor: "rgba(234, 88, 12, 0.8)", scale: 1.02 }}
            >
              <motion.div
                className="absolute top-0 right-0 w-40 h-40 bg-orange-500/10 rounded-full blur-2xl"
                animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <div className="relative z-10 space-y-6">
                {/* Headline */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="space-y-2"
                >
                  <h4 className="text-primary font-black text-2xl md:text-3xl">
                    From Zero to{" "}
                    <motion.span
                      className="relative inline-block text-transparent bg-gradient-to-r from-orange-600 via-red-500 to-pink-500 bg-clip-text"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
                      viewport={{ once: false, amount: 0.3 }}
                    >
                      100+ Customers in 48 Hours
                    </motion.span>
                  </h4>
                </motion.div>

                {/* Subheading */}
                <motion.div
                  className="p-4 bg-orange-50/60 rounded-lg border-l-4 border-orange-500"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  viewport={{ once: false, amount: 0.3 }}
                  whileHover={{ backgroundColor: "rgba(255, 237, 213, 1)" }}
                >
                  <p className="text-foreground font-bold text-lg italic">
                    We Don't Wait for Customers. We Go Get Them.
                  </p>
                </motion.div>

                {/* Main Content */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <motion.p
                    className="text-foreground leading-relaxed"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.45 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    To ensure your studio is profitable from month one, we execute our signature <motion.span
                      className="font-bold text-orange-600"
                      whileHover={{ scale: 1.05 }}
                    >"Clean Sweep"</motion.span> marketing blitz during your opening weekend.
                  </motion.p>

                  {/* Special Offer Card */}
                  <motion.div
                    className="p-5 bg-gradient-to-r from-orange-100/80 to-red-100/60 rounded-xl border-2 border-orange-400/60"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    viewport={{ once: false, amount: 0.3 }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(234, 88, 12, 0.9)" }}
                  >
                    <p className="text-foreground font-bold text-lg text-center">
                      🎁 Premium High-Pressure Foam Wash{" "}
                      <motion.span
                        className="text-orange-700 text-2xl"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        ₹99
                      </motion.span>
                    </p>
                    <p className="text-sm text-muted-foreground text-center mt-2">
                      Exterior Only - Introductory Offer
                    </p>
                  </motion.div>

                  {/* Strategy Explanation */}
                  <motion.div
                    className="p-5 bg-blue-50/60 rounded-lg border-l-4 border-blue-500"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.55 }}
                    viewport={{ once: false, amount: 0.3 }}
                    whileHover={{ backgroundColor: "rgba(226, 239, 250, 1)" }}
                  >
                    <p className="text-foreground font-semibold mb-2">💡 The Strategy:</p>
                    <p className="text-muted-foreground leading-relaxed">
                      This SOP is designed to funnel customers into our high-margin <motion.span
                        className="font-bold text-blue-600"
                        whileHover={{ scale: 1.05 }}
                      >"Welcome Club"</motion.span> packages, converting a one-time curious visitor into a long-term, high-ticket detailing client.
                    </p>
                  </motion.div>

                  {/* Key Points */}
                  <motion.div
                    className="space-y-2 mt-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    {[
                      "Rapid customer acquisition during launch week",
                      "High-margin upsell into loyalty packages",
                      "Long-term customer lifetime value",
                      "Proven 48-hour profitability model"
                    ].map((point, idx) => (
                      <motion.div
                        key={idx}
                        className="flex gap-3 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.65 + idx * 0.08 }}
                        viewport={{ once: false, amount: 0.3 }}
                      >
                        <span className="text-orange-600 font-bold flex-shrink-0 text-lg">✓</span>
                        <span className="text-foreground">{point}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Become a Partner Section */}
      <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32 bg-gradient-to-b from-white via-accent/5 to-white relative overflow-hidden">
        <GsapPartnershipBackground className="opacity-60" />
        <div className="section-container">
          <motion.div
            className="max-w-5xl mx-auto px-2 sm:px-0"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* Card */}
            <motion.div
              className="bg-white p-6 sm:p-8 md:p-12 lg:p-14 xl:p-16 rounded-2xl border-2 border-accent/40 shadow-xl hover:shadow-2xl transition-all overflow-hidden relative"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ borderColor: "rgba(0, 167, 157, 0.8)" }}
            >
              {/* Decorative background */}
              <motion.div
                className="absolute top-0 right-0 w-60 h-60 bg-accent/10 rounded-full blur-3xl"
                animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              />

              <div className="relative z-10 space-y-6 sm:space-y-8">
                {/* Header */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <motion.div
                    className="inline-block"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.25 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    <div className="px-4 py-2 bg-accent/15 border-2 border-accent rounded-full">
                      <span className="text-accent font-bold text-xs sm:text-sm tracking-widest uppercase">✨ Partnership</span>
                    </div>
                  </motion.div>

                  <motion.h2
                    className="text-primary text-2xl sm:text-3xl md:text-4xl font-black leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    Become a Kaarwash24 Partner
                  </motion.h2>

                  <motion.p
                    className="text-base sm:text-lg text-muted-foreground leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    Join the Kaarwash24 family for zero-hassle setup with a brand that understands the Indian car enthusiast's mindset.
                  </motion.p>
                </motion.div>

                {/* Form */}
                <motion.form
                  onSubmit={handleSubmit}
                  className="space-y-4 sm:space-y-5"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
                    {/* Name Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.45, type: "spring", stiffness: 100 }}
                      viewport={{ once: false, amount: 0.3 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="group"
                    >
                      <label htmlFor="franchise-name" className="block text-xs sm:text-sm font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                        Full Name *
                      </label>
                      <motion.div
                        className="relative"
                        whileFocus="focused"
                      >
                        <input
                          id="franchise-name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 sm:py-4 min-h-[44px] sm:min-h-[48px] border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all group-hover:border-accent/50 text-base"
                          placeholder="Your Name"
                        />
                        <motion.div
                          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-accent to-accent/50 rounded-lg"
                          initial={{ width: 0 }}
                          whileFocus={{ width: "100%" }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    </motion.div>

                    {/* Phone Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 100 }}
                      viewport={{ once: false, amount: 0.3 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="group"
                    >
                      <label htmlFor="franchise-phone" className="block text-xs sm:text-sm font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                        Phone Number *
                      </label>
                      <motion.div className="relative">
                        <input
                          id="franchise-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 sm:py-4 min-h-[44px] sm:min-h-[48px] border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all group-hover:border-accent/50 text-base"
                          placeholder="+91 XXXXXXXXXX"
                        />
                        <motion.div
                          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-accent to-accent/50 rounded-lg"
                          initial={{ width: 0 }}
                          whileFocus={{ width: "100%" }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    </motion.div>

                    {/* City Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.55, type: "spring", stiffness: 100 }}
                      viewport={{ once: false, amount: 0.3 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="group"
                    >
                      <label htmlFor="franchise-city" className="block text-xs sm:text-sm font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                        City *
                      </label>
                      <motion.div className="relative">
                        <input
                          id="franchise-city"
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 sm:py-4 min-h-[44px] sm:min-h-[48px] border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all group-hover:border-accent/50 text-base"
                          placeholder="Your City"
                        />
                        <motion.div
                          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-accent to-accent/50 rounded-lg"
                          initial={{ width: 0 }}
                          whileFocus={{ width: "100%" }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    </motion.div>

                    {/* Investment Budget Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.6, type: "spring", stiffness: 100 }}
                      viewport={{ once: false, amount: 0.3 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="group"
                    >
                      <label htmlFor="franchise-budget" className="block text-xs sm:text-sm font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                        Investment Budget *
                      </label>
                      <motion.div className="relative">
                        <select
                          id="franchise-budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 sm:py-4 min-h-[44px] sm:min-h-[48px] border-2 border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all group-hover:border-accent/50 appearance-none cursor-pointer text-base"
                        >
                          <option value="">Select Budget Range</option>
                          <option value="below-10">Below ₹10 Lakhs</option>
                          <option value="10-15">₹10-15 Lakhs</option>
                          <option value="15-20">₹15-20 Lakhs</option>
                          <option value="above-20">Above ₹20 Lakhs</option>
                        </select>
                        {/* Dropdown arrow */}
                        <motion.svg
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-accent pointer-events-none"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          animate={{ rotate: formData.budget ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </motion.svg>
                        <motion.div
                          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-accent to-accent/50 rounded-lg"
                          initial={{ width: 0 }}
                          whileFocus={{ width: "100%" }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.65 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    <motion.button
                      type="submit"
                      className="w-full btn-accent text-base sm:text-lg font-bold py-3 sm:py-4 min-h-[44px] sm:min-h-[52px] shadow-lg hover:shadow-2xl relative overflow-hidden group"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Animated background shine */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />

                      {/* Button text with animation */}
                      <motion.span
                        className="relative z-10 block"
                        initial={{ opacity: 1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        Get Started as a Partner
                      </motion.span>

                      {/* Animated pulse ring on hover */}
                      <motion.div
                        className="absolute inset-0 rounded-lg border-2 border-accent-foreground opacity-0"
                        whileHover={{ opacity: 1, scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                      />
                    </motion.button>
                  </motion.div>

                  {/* Disclaimer */}
                  <motion.p
                    className="text-xs text-muted-foreground text-center"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    ✓ We'll review your profile and get back to you within 24 hours
                  </motion.p>
                </motion.form>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gradient-to-br from-primary via-primary/98 to-primary/95 text-primary-foreground py-6 sm:py-7 md:py-8 border-t-4 border-accent relative overflow-hidden">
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 mb-4 sm:mb-6">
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
              <h4 className="font-bold text-white text-xs sm:text-sm tracking-widest mb-2 flex items-center gap-1">
                <span className="w-0.5 h-3 bg-accent rounded-full"></span>Links
              </h4>
              <ul className="space-y-1 text-xs text-primary-foreground/70">
                <li><Link to="/" className="hover:text-accent transition-colors text-xs sm:text-sm">Home</Link></li>
                <li><Link to="/services" className="hover:text-accent transition-colors text-xs sm:text-sm">Services</Link></li>
                <li><Link to="/franchise" className="hover:text-accent transition-colors text-xs sm:text-sm">Franchise</Link></li>
                <li><Link to="/contact" className="hover:text-accent transition-colors text-xs sm:text-sm">Contact</Link></li>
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
              <h4 className="font-bold text-white text-xs sm:text-sm tracking-widest mb-2 flex items-center gap-1">
                <span className="w-0.5 h-3 bg-accent rounded-full"></span>Contact
              </h4>
              <ul className="space-y-1 text-xs text-primary-foreground/70">
                <li><a href="tel:+917480011800" className="hover:text-accent transition-colors text-xs sm:text-sm">+91 74800 11800</a></li>
                <li><a href="mailto:info@kaarwash24.com" className="hover:text-accent transition-colors text-xs sm:text-sm">info@kaarwash24.com</a></li>
                <li className="text-primary-foreground/60 text-xs sm:text-sm">9 AM – 8 PM</li>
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
              <h4 className="font-bold text-white text-xs sm:text-sm tracking-widest mb-3 flex items-center gap-1">
                <span className="w-0.5 h-3 bg-accent rounded-full"></span>Follow Us
              </h4>
              <div className="flex gap-3 sm:gap-4">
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
                    <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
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
              <h4 className="font-bold text-white text-xs sm:text-sm tracking-widest mb-2 flex items-center gap-1">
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
            className="h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent my-2 sm:my-3"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
          />

          {/* Bottom Credit */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-xs sm:text-sm text-primary-foreground/50 gap-2 sm:gap-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <p>© 2024 Kaarwash24 • Premium Car Detailing</p>
            <div className="flex items-center gap-1 text-accent text-xs sm:text-sm">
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
