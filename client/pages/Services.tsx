import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Droplet, Sparkles, Shield, Star, Zap, Eye, X, Instagram, Facebook, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import { AnimatedCard, AnimatedButton } from "@/components/animated";
import GsapGridBackground from "@/components/GsapGridBackground";
import GsapGalleryBackground from "@/components/GsapGalleryBackground";
import GsapWhyChooseBackground from "@/components/GsapWhyChooseBackground";
import GsapFaqBackground from "@/components/GsapFaqBackground";
import GsapServicesHeroBackground from "@/components/GsapServicesHeroBackground";

function CarouselGallery() {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [imageRotation, setImageRotation] = useState(0);

  const galleryItems = [
    {
      img: "https://cdn.builder.io/api/v1/image/assets%2F75bd65c6ce844fb3adc69becb6753f9e%2F7705bbbef5784cd4b87073f1a68214ff?format=webp&width=800&height=1200",
      title: "Storefront View",
      desc: "Modern studio facility"
    },
    {
      img: "https://cdn.builder.io/api/v1/image/assets%2F75bd65c6ce844fb3adc69becb6753f9e%2Ff3393daf81654c80bf7c538987691cb4?format=webp&width=800&height=1200",
      title: "Premium Studio Interior",
      desc: "State-of-the-art detailing workspace"
    },
    {
      img: "https://cdn.builder.io/api/v1/image/assets%2F75bd65c6ce844fb3adc69becb6753f9e%2F5f6fc1d9425d48f095f567e4b6984bb0?format=webp&width=800&height=1200",
      title: "Professional Team",
      desc: "Expert car care specialists"
    },
    {
      img: "https://cdn.builder.io/api/v1/image/assets%2F75bd65c6ce844fb3adc69becb6753f9e%2Ffbc815c6cfc94c4b82280558448f8b22?format=webp&width=800&height=1200",
      title: "Vehicle Service",
      desc: "Professional detailing in progress"
    },
    {
      img: "https://cdn.builder.io/api/v1/image/assets%2F75bd65c6ce844fb3adc69becb6753f9e%2F6a9e92a01d454eefb4d62a38c55500e7?format=webp&width=800&height=1200",
      title: "Expert Technician",
      desc: "Premium car care service"
    }
  ];

  // Spread positions for each card on hover
  const spreadPositions = [
    { x: -280, y: 30, rotate: -18 },  // card-1
    { x: -140, y: -15, rotate: -8 },   // card-2
    { x: 0, y: -30, rotate: 0 },      // card-3 (center)
    { x: 140, y: -15, rotate: 8 },     // card-4
    { x: 280, y: 30, rotate: 18 }     // card-5
  ];

  return (
    <motion.div
      className="flex items-center justify-center min-h-[700px]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div
        className="relative w-96 h-96 cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {galleryItems.map((item, idx) => (
          <StackedCard
            key={idx}
            item={item}
            index={idx}
            isHovered={isHovered}
            spreadPosition={spreadPositions[idx]}
            zIndex={galleryItems.length - idx}
            isSelected={selectedImageIndex === idx}
            onSelect={() => setSelectedImageIndex(idx)}
          />
        ))}
      </div>

      {/* Modal Lightbox */}
      {selectedImageIndex !== null && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setSelectedImageIndex(null)}
        >
          <motion.div
            className="relative max-w-4xl max-h-[90vh] w-full h-full bg-white rounded-2xl overflow-hidden"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-4 right-4 z-10 bg-accent text-white p-2 rounded-full hover:bg-accent/80 transition-all hover:scale-110 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
              aria-label="Close gallery image"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image */}
            <div className="relative w-full h-full flex items-center justify-center bg-black">
              <motion.img
                src={galleryItems[selectedImageIndex].img}
                alt={galleryItems[selectedImageIndex].title}
                className="max-w-full max-h-full object-contain"
                animate={{ rotate: imageRotation }}
                transition={{ duration: 0.3 }}
              />
            </div>


            {/* Navigation Arrows */}
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                setImageRotation(0);
                setSelectedImageIndex((selectedImageIndex - 1 + galleryItems.length) % galleryItems.length);
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-accent/90 text-white p-3 rounded-full hover:bg-accent transition-all hover:scale-110 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous image"
            >
              ←
            </motion.button>

            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                setImageRotation(0);
                setSelectedImageIndex((selectedImageIndex + 1) % galleryItems.length);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-accent/90 text-white p-3 rounded-full hover:bg-accent transition-all hover:scale-110 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next image"
            >
              →
            </motion.button>

            {/* Rotate Button */}
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                setImageRotation((prev) => (prev + 90) % 360);
              }}
              className="absolute bottom-4 left-4 z-10 bg-accent/90 text-white p-3 rounded-full hover:bg-accent transition-all hover:scale-110 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Rotate image 90 degrees"
            >
              ↻
            </motion.button>

            {/* Image Counter */}
            <motion.div
              className="absolute top-4 left-4 bg-black/50 text-white px-4 py-2 rounded-full text-sm font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {selectedImageIndex + 1} / {galleryItems.length}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}

interface StackedCardProps {
  item: {
    img: string;
    title: string;
    desc: string;
  };
  index: number;
  isHovered: boolean;
  spreadPosition: { x: number; y: number; rotate: number };
  zIndex: number;
  isSelected: boolean;
  onSelect: () => void;
}

function StackedCard({ item, index, isHovered, spreadPosition, zIndex, isSelected, onSelect }: StackedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      animate={{
        x: isHovered ? spreadPosition.x : 0,
        y: isHovered ? spreadPosition.y : 0,
        rotate: isHovered ? spreadPosition.rotate : 0,
        scale: isSelected ? 0.95 : 1
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
        type: "spring",
        stiffness: 100,
        damping: 20
      }}
      onClick={onSelect}
      className="absolute w-72 h-96 rounded-3xl overflow-hidden shadow-2xl group cursor-pointer hover:shadow-3xl transition-shadow"
      style={{
        left: "50%",
        top: "50%",
        marginLeft: "-144px",
        marginTop: "-192px",
        zIndex: zIndex,
        transformOrigin: "center"
      }}
    >
      {/* Image container */}
      <div className="relative w-full h-full overflow-hidden bg-gray-900">
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Dark overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/0"
          initial={{ opacity: 0.5 }}
          whileHover={{ opacity: 0.8 }}
          transition={{ duration: 0.3 }}
        />

        {/* Animated light sweep effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.7 }}
          style={{ pointerEvents: "none" }}
        />
      </div>

      {/* Content overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end p-5 rounded-3xl"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileHover={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="text-white space-y-1"
        >
          <h3 className="font-bold text-lg drop-shadow-lg">{item.title}</h3>
          <p className="text-xs text-white/90 drop-shadow-lg">{item.desc}</p>
        </motion.div>
      </motion.div>

      {/* Badge indicator */}
      <motion.div
        className="absolute top-4 right-4 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
      >
        ✓
      </motion.div>

      {/* Border glow */}
      <motion.div
        className="absolute inset-0 rounded-3xl border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity group-hover:shadow-[0_0_30px_rgba(0,184,175,0.5)]"
        style={{ pointerEvents: "none" }}
        animate={isSelected ? { opacity: 1 } : {}}
      />

      {/* Selected indicator ring */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 rounded-3xl border-4 border-accent"
          style={{ pointerEvents: "none" }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  );
}

export default function Services() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const serviceCategories = [
    {
      title: "Professional Car Wash Services",
      description: "Professional exterior wash with advanced water systems",
      color: "blue",
      colorGradient: "from-blue-100/60 to-cyan-100/40",
      borderColor: "border-blue-300/50",
      iconBg: "bg-blue-500/10",
      badge: "bg-blue-500/20 text-blue-700",
      services: [
        {
          name: "Underbody Wash",
          hatchback: "₹150",
          sedan: "₹200",
          suv: "₹250",
        },
        {
          name: "Basic Exterior Wash",
          hatchback: "₹200",
          sedan: "₹250",
          suv: "₹300",
        },
        {
          name: "Regular Car Wash (Int. Vacuum + Ext. Foam Wash)",
          hatchback: "₹400",
          sedan: "₹450",
          suv: "₹500",
        },
        {
          name: "Premium Car Wash",
          hatchback: "₹700",
          sedan: "₹800",
          suv: "₹900",
        },
        {
          name: "PH Wash (PH Balanced Routine Wash)",
          hatchback: "₹800",
          sedan: "₹900",
          suv: "₹1,000",
        },
      ],
    },
    {
      title: "Interior Cleaning & Detailing",
      description: "Deep clean for upholstery, carpets, and air quality",
      color: "purple",
      colorGradient: "from-purple-100/60 to-pink-100/40",
      borderColor: "border-purple-300/50",
      iconBg: "bg-purple-500/10",
      badge: "bg-purple-500/20 text-purple-700",
      services: [
        {
          name: "Interior Vacuum Cleaning",
          hatchback: "₹200",
          sedan: "₹250",
          suv: "₹300",
        },
        {
          name: "Dashboard & Plastic Trim Cleaning",
          hatchback: "₹250",
          sedan: "₹300",
          suv: "₹350",
        },
        {
          name: "Leather Seat Cleaning & Conditioning",
          hatchback: "₹350",
          sedan: "₹400",
          suv: "₹450",
        },
        {
          name: "Odor Removal & Sanitization",
          hatchback: "₹600",
          sedan: "₹600",
          suv: "₹650",
        },
        {
          name: "Deep Cleaning (Interior + Exterior)",
          hatchback: "₹2,000",
          sedan: "₹2,500",
          suv: "₹3,000",
        },
      ],
    },
    {
      title: "Paint Protection & Correction",
      description: "Advanced protection for paint longevity and shine",
      color: "emerald",
      colorGradient: "from-emerald-100/60 to-teal-100/40",
      borderColor: "border-emerald-300/50",
      iconBg: "bg-emerald-500/10",
      badge: "bg-emerald-500/20 text-emerald-700",
      services: [
        {
          name: "Wax Polishing (Gloss Enhancement)",
          hatchback: "₹900",
          sedan: "₹1,200",
          suv: "₹1,500",
        },
        {
          name: "Teflon Coating (6-Month Protection)",
          hatchback: "₹2,000",
          sedan: "₹2,500",
          suv: "₹3,500",
        },
        {
          name: "3-Step Paint Correction (Swirl & Scratch Removal)",
          hatchback: "₹4,000",
          sedan: "₹4,500",
          suv: "₹5,500",
        },
        {
          name: "Chrome Polish & Rubbing",
          hatchback: "₹250",
          sedan: "₹300",
          suv: "₹350",
        },
        {
          name: "Tar & Gum Removal",
          hatchback: "₹300",
          sedan: "₹350",
          suv: "₹400",
        },
        {
          name: "Plastic & Fiber Restoration",
          hatchback: "₹300",
          sedan: "₹350",
          suv: "₹400",
        },
        {
          name: "Hard Water Stain Removal",
          hatchback: "₹300",
          sedan: "₹350",
          suv: "₹350",
        },
      ],
    },
    {
      title: "Wheels, Tyres & Engine Care",
      description: "Specialized wheel, tyre, and engine maintenance services",
      color: "orange",
      colorGradient: "from-orange-100/60 to-amber-100/40",
      borderColor: "border-orange-300/50",
      iconBg: "bg-orange-500/10",
      badge: "bg-orange-500/20 text-orange-700",
      services: [
        {
          name: "Tyre & Wheel Cleaning",
          hatchback: "₹150",
          sedan: "₹200",
          suv: "₹250",
        },
        {
          name: "Tyre Polishing",
          hatchback: "₹100",
          sedan: "₹150",
          suv: "₹200",
        },
        {
          name: "Tyre + Alloy Wheel Detailing",
          hatchback: "₹250",
          sedan: "₹300",
          suv: "₹350",
        },
        {
          name: "Engine Degreasing",
          hatchback: "₹250",
          sedan: "₹300",
          suv: "₹350",
        },
        {
          name: "Engine Detailing",
          hatchback: "₹400",
          sedan: "₹450",
          suv: "₹500",
        },
      ],
    },
    {
      title: "Specialty & Vision Treatments",
      description: "Premium glass and lighting treatments for enhanced safety and clarity",
      color: "indigo",
      colorGradient: "from-indigo-100/60 to-violet-100/40",
      borderColor: "border-indigo-300/50",
      iconBg: "bg-indigo-500/10",
      badge: "bg-indigo-500/20 text-indigo-700",
      services: [
        {
          name: "Glass Cleaning",
          hatchback: "₹100",
          sedan: "₹150",
          suv: "₹200",
        },
        {
          name: "Headlight Restoration",
          hatchback: "₹800",
          sedan: "₹800",
          suv: "₹800",
        },
      ],
    },
  ];

  const faqs = [
    {
      question: "What is the difference between a Regular Car Wash and a PH Wash?",
      answer:
        "The Regular Car Wash includes an interior vacuum and exterior foam wash. The PH Wash uses pH-balanced cleaning agents specifically designed for routine maintenance to ensure your car's paint and existing wax layers are not stripped away during the process.",
    },
    {
      question: "How often should I get my car's engine detailed?",
      answer:
        "We recommend Engine Detailing or Degreasing every 3 to 6 months. This helps prevent the buildup of grime and grease, making it easier to spot potential leaks and keeping the 'heart' of your high-performance vehicle running cool.",
    },
    {
      question: "Does the 3-Step Paint Correction remove all scratches?",
      answer:
        "Our 3-Step Paint Correction is highly effective at removing swirl marks and light surface scratches. While it restores a deep mirror-like shine, very deep scratches that have penetrated the base coat may require more intensive bodywork.",
    },
    {
      question: "How long does the Teflon Coating last?",
      answer:
        "The Teflon Coating service at Kaarwash24 provides a durable layer of protection that typically lasts for up to 6 months. It helps protect your paint from environmental contaminants and enhances the car's gloss.",
    },
    {
      question: "What is included in the Deep Cleaning (Interior + Exterior) package?",
      answer:
        "This is our most comprehensive single-day service. It combines a thorough exterior detailing with a complete interior overhaul, including vacuuming, dashboard cleaning, and sanitization.",
    },
    {
      question: "Can you remove hard water spots from my windows and bodywork?",
      answer:
        "Yes, we offer a specialized Hard Water Stain Removal service starting at ₹300. This treatment safely removes mineral deposits that regular washing cannot eliminate.",
    },
    {
      question: "Are your cleaning products safe for leather seats?",
      answer:
        "Absolutely. Our Leather Seat Cleaning & Conditioning service uses premium, pH-neutral conditioners that clean the leather while restoring its natural oils to prevent cracking and fading.",
    },
    {
      question: "How do the Protection Plans work?",
      answer:
        "Our Protection Plans (ranging from 1 to 5 years) offer long-term value. Depending on the plan you choose, you can receive up to 4 free maintenance visits to keep your car's protection layers performing at their best.",
    },
    {
      question: "Why should I choose Headlight Restoration instead of just cleaning them?",
      answer:
        "Standard cleaning only removes surface dirt. Our Headlight Restoration service treats the oxidation and 'yellowing' of the plastic lens, significantly improving light output and nighttime visibility.",
    },
    {
      question: "Do I need to book an appointment for a Basic Exterior Wash?",
      answer:
        "While we welcome walk-ins for quick services like the Basic Exterior or Underbody Wash, we recommend booking an appointment for detailing services to ensure our specialists can give your vehicle the dedicated time it requires.",
    },
  ];

  return (
    <div className="bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pb-24 bg-gradient-to-br from-primary/5 via-accent/3 to-white relative overflow-hidden">
        <GsapServicesHeroBackground />
        <motion.div
          className="absolute top-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <div className="section-container relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-primary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Your car doesn't need quick cleaning.{" "}
              <motion.span
                className="text-accent font-black"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                It needs professional care.
              </motion.span>
            </motion.h1>

            <motion.div
              className="flex items-center justify-center gap-6 text-lg text-muted-foreground flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {["Safe wash methods", "Paint-friendly products", "Finish that lasts longer"].map(
                (item, idx) => (
                  <motion.span
                    key={idx}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                  >
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    {item}
                  </motion.span>
                )
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              whileHover={{ scale: 1.05 }}
            >
              <Link
                to="/contact"
                className="btn-accent inline-block bg-gradient-to-r from-accent to-accent/80 hover:shadow-xl transition-all"
              >
                Book Your Service Now
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Decorative Divider */}
      <div className="relative h-20 bg-gradient-to-b from-white via-white to-blue-50/40 flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "80%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
          className="h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full shadow-lg"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: false, amount: 0.5 }}
          className="absolute px-6 py-2 bg-white rounded-full border-2 border-accent text-accent font-bold text-sm tracking-widest uppercase"
        >
          ✨ Premium Services
        </motion.div>
      </div>

      {/* Service Categories */}
      <section id="services" className="py-8 sm:py-16 lg:py-24 bg-gradient-to-b from-blue-50/40 via-purple-50/30 to-pink-50/40">
        <div className="section-container">
          {serviceCategories.map((category, idx) => (
            <motion.div
              key={idx}
              className="mb-20 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: false, amount: 0.2 }}
            >
              {/* Animated Background for this specific service category - Always Visible */}
              <div className="absolute inset-x-0 -top-10 -bottom-10 -z-10 rounded-[3rem] overflow-hidden opacity-100 bg-white/50 backdrop-blur-sm shadow-sm border border-slate-100">
                <GsapGridBackground className="opacity-100" />
              </div>

              {/* Category Header */}
              <motion.div
                className={`mb-10 p-8 rounded-2xl bg-gradient-to-r ${category.colorGradient} border-2 ${category.borderColor} relative overflow-hidden group shadow-lg hover:shadow-2xl transition-all cursor-pointer`}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: idx * 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Animated background shapes */}
                <motion.div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"
                  style={{
                    background: idx === 0 ? "linear-gradient(135deg, #3b82f6, #06b6d4)" : idx === 1 ? "linear-gradient(135deg, #a855f7, #ec4899)" : idx === 2 ? "linear-gradient(135deg, #10b981, #14b8a6)" : idx === 3 ? "linear-gradient(135deg, #f97316, #fbbf24)" : "linear-gradient(135deg, #4f46e5, #a78bfa)"
                  }}
                  animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />

                <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                  <motion.div
                    className={`flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-xl ${category.iconBg} flex items-center justify-center shadow-md relative`}
                    whileHover={{ scale: 1.2, rotate: 15 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
                  >
                    {/* Glow effect on hover */}
                    <motion.div
                      className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"
                    />
                    {idx === 0 && <Droplet className="w-8 h-8 text-blue-600" />}
                    {idx === 1 && <Sparkles className="w-8 h-8 text-purple-600" />}
                    {idx === 2 && <Shield className="w-8 h-8 text-emerald-600" />}
                    {idx === 3 && <Zap className="w-8 h-8 text-orange-600" />}
                    {idx === 4 && <Eye className="w-8 h-8 text-indigo-600" />}
                  </motion.div>

                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 mb-2">
                      <h2 className="text-primary text-lg sm:text-2xl font-black">{category.title}</h2>
                      <motion.span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${category.badge}`}
                        animate={{ y: [0, -2, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {idx === 0 ? "⭐ Popular" : idx === 1 ? "👑 Premium" : idx === 2 ? "🏆 Best Seller" : idx === 3 ? "⚡ Performance" : "👁️ Vision"}
                      </motion.span>
                    </div>
                    <p className="text-muted-foreground font-medium">{category.description}</p>
                  </div>
                </div>
              </motion.div>

              {/* Pricing Table with enhanced styling */}
              <motion.div
                className="overflow-x-auto rounded-2xl shadow-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <table className="w-full min-w-max sm:min-w-0">
                  <thead>
                    <tr className={`bg-gradient-to-r ${category.colorGradient} border-b-3 ${category.borderColor}`}>
                      <th className="text-left py-2 sm:py-3 md:py-5 px-2 sm:px-4 md:px-6 font-black text-primary text-xs sm:text-sm md:text-lg whitespace-nowrap">
                        Service
                      </th>
                      <th className="text-center py-2 sm:py-3 md:py-5 px-1.5 sm:px-3 md:px-6 font-black text-primary text-xs sm:text-sm md:text-lg whitespace-nowrap">
                        <span className="hidden sm:inline">🚗 Hatchback</span>
                        <span className="sm:hidden">🚗 HB</span>
                      </th>
                      <th className="text-center py-2 sm:py-3 md:py-5 px-1.5 sm:px-3 md:px-6 font-black text-primary text-xs sm:text-sm md:text-lg whitespace-nowrap">
                        <span className="hidden sm:inline">🚙 Sedan</span>
                        <span className="sm:hidden">🚙 SD</span>
                      </th>
                      <th className="text-center py-2 sm:py-3 md:py-5 px-1.5 sm:px-3 md:px-6 font-black text-primary text-xs sm:text-sm md:text-lg whitespace-nowrap">
                        <span className="hidden sm:inline">🚐 SUV</span>
                        <span className="sm:hidden">🚐 SUV</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white/80 backdrop-blur-sm">
                    {category.services.map((service, sidx) => (
                      <motion.tr
                        key={sidx}
                        className={`border-b-2 border-l-4 border-l-transparent ${category.borderColor} hover:bg-gradient-to-r hover:border-l-accent ${category.colorGradient} transition-all duration-300 group relative cursor-pointer`}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 + sidx * 0.08 }}
                        viewport={{ once: false, amount: 0.3 }}
                        whileHover={{ scale: 1.02, x: 5 }}
                      >
                        <td className="py-2 sm:py-3 md:py-5 px-2 sm:px-4 md:px-6 text-foreground font-bold text-xs sm:text-sm md:text-lg group-hover:text-primary transition-colors whitespace-normal sm:whitespace-nowrap">
                          <span className="hidden sm:inline">⭐ </span>{service.name}
                        </td>
                        <td className="text-center py-2 sm:py-3 md:py-5 px-1 sm:px-3 md:px-6 font-black group/price">
                          <motion.span
                            className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent text-xs sm:text-sm md:text-xl relative"
                            whileHover={{ scale: 1.2, fontWeight: 900 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          >
                            {service.hatchback}
                          </motion.span>
                        </td>
                        <td className="text-center py-2 sm:py-3 md:py-5 px-1 sm:px-3 md:px-6 font-black group/price">
                          <motion.span
                            className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent text-xs sm:text-sm md:text-xl relative"
                            whileHover={{ scale: 1.2, fontWeight: 900 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          >
                            {service.sedan}
                          </motion.span>
                        </td>
                        <td className="text-center py-2 sm:py-3 md:py-5 px-1 sm:px-3 md:px-6 font-black group/price">
                          <motion.span
                            className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent text-xs sm:text-sm md:text-xl relative"
                            whileHover={{ scale: 1.2, fontWeight: 900 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          >
                            {service.suv}
                          </motion.span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ceramic Coating Protection Plans */}
      <section id="protection-plans" className="section-padding bg-gradient-to-b from-white via-pink-50/20 to-purple-50/20">
        <div className="section-container">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h2 className="text-primary text-4xl font-black mb-6">Ceramic Coating Protection Plans</h2>
            <motion.div
              className="h-1 w-40 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: 160 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            />
            <p className="text-lg text-muted-foreground mt-6">Choose your perfect protection plan with bonus maintenance included</p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              className="overflow-hidden rounded-2xl shadow-2xl bg-white"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <div className="overflow-x-auto">
                <table className="w-full border-collapse min-w-max sm:min-w-0">
                  <thead>
                    <tr className="bg-gradient-to-r from-pink-500 to-purple-500">
                      <th className="py-2 sm:py-3 md:py-5 px-2 sm:px-4 md:px-6 font-black text-white text-xs sm:text-sm md:text-base text-left border-r border-white/20 whitespace-nowrap">
                        Protection
                      </th>
                      <th className="py-2 sm:py-3 md:py-5 px-1.5 sm:px-3 md:px-6 font-black text-white text-xs sm:text-sm md:text-base text-center border-r border-white/20 whitespace-nowrap">
                        <span className="hidden sm:inline">Bonus Maintenance</span>
                        <span className="sm:hidden">Bonus</span>
                      </th>
                      <th className="py-2 sm:py-3 md:py-5 px-1 sm:px-2 md:px-4 font-black text-white text-xs sm:text-sm md:text-base text-center border-r border-white/20 whitespace-nowrap">
                        <span className="hidden sm:inline">🚗 Hatchback</span>
                        <span className="sm:hidden">🚗 HB</span>
                      </th>
                      <th className="py-2 sm:py-3 md:py-5 px-1 sm:px-2 md:px-4 font-black text-white text-xs sm:text-sm md:text-base text-center border-r border-white/20 whitespace-nowrap">
                        <span className="hidden sm:inline">🚙 Sedan</span>
                        <span className="sm:hidden">🚙 SD</span>
                      </th>
                      <th className="py-2 sm:py-3 md:py-5 px-1 sm:px-2 md:px-4 font-black text-white text-xs sm:text-sm md:text-base text-center whitespace-nowrap">
                        <span className="hidden sm:inline">🚐 SUV</span>
                        <span className="sm:hidden">🚐 SUV</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        period: "1 Year",
                        bonus: "NA",
                        hatchback: "₹7,000",
                        sedan: "₹9,000",
                        suv: "₹11,000",
                        isPopular: false
                      },
                      {
                        period: "2 Year",
                        bonus: "1 FREE Maintenance",
                        hatchback: "₹9,000",
                        sedan: "₹11,000",
                        suv: "₹13,000",
                        isPopular: false
                      },
                      {
                        period: "3 Year",
                        bonus: "2 FREE Maintenance",
                        hatchback: "₹11,000",
                        sedan: "₹13,000",
                        suv: "₹16,000",
                        isPopular: true
                      },
                      {
                        period: "5 Year",
                        bonus: "4 FREE Maintenance",
                        hatchback: "₹22,000",
                        sedan: "₹26,000",
                        suv: "₹30,000",
                        isPopular: false
                      },
                    ].map((plan, idx) => (
                      <motion.tr
                        key={idx}
                        className={`transition-all duration-300 group cursor-pointer relative ${plan.isPopular
                          ? "bg-pink-100/80 border-l-4 border-l-pink-500 shadow-lg"
                          : "bg-white hover:bg-pink-50/50 border-l-4 border-l-transparent"
                          } border-b border-gray-200`}
                        initial={{ opacity: 0, y: 20, x: -30 }}
                        whileInView={{ opacity: 1, y: 0, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 + idx * 0.12 }}
                        viewport={{ once: false, amount: 0.3 }}
                        whileHover={!plan.isPopular ? { scale: 1.02, x: 5, backgroundColor: "rgba(252, 182, 244, 0.3)" } : { scale: 1.02 }}
                      >
                        <td className="py-2 sm:py-3 md:py-4 px-2 sm:px-3 md:px-6 text-foreground font-bold text-xs sm:text-sm md:text-base border-r border-gray-100 whitespace-nowrap">
                          <span className="hidden sm:inline">⭐ </span>{plan.period}
                        </td>
                        <td className="text-center py-2 sm:py-3 md:py-4 px-1 sm:px-2 md:px-4 font-semibold text-pink-600 text-xs sm:text-sm md:text-base border-r border-gray-100">
                          <span className="hidden sm:inline">{plan.bonus}</span>
                          <span className="sm:hidden text-xs whitespace-nowrap">{plan.bonus.split(' ')[0]}</span>
                        </td>
                        <td className="text-center py-2 sm:py-3 md:py-4 px-0.5 sm:px-2 md:px-4 font-black border-r border-gray-100">
                          <motion.span
                            className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent text-xs sm:text-sm md:text-lg"
                            whileHover={{ scale: 1.25, fontWeight: 900 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          >
                            {plan.hatchback}
                          </motion.span>
                        </td>
                        <td className="text-center py-2 sm:py-3 md:py-4 px-0.5 sm:px-2 md:px-4 font-black border-r border-gray-100">
                          <motion.span
                            className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent text-xs sm:text-sm md:text-lg"
                            whileHover={{ scale: 1.25, fontWeight: 900 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          >
                            {plan.sedan}
                          </motion.span>
                        </td>
                        <td className="text-center py-2 sm:py-3 md:py-4 px-0.5 sm:px-2 md:px-4 font-black">
                          <motion.span
                            className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent text-xs sm:text-sm md:text-lg"
                            whileHover={{ scale: 1.25, fontWeight: 900 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          >
                            {plan.suv}
                          </motion.span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            <motion.div
              className="mt-8 p-6 bg-gradient-to-r from-pink-100/50 to-purple-100/50 rounded-xl border-2 border-pink-300 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <p className="text-muted-foreground text-sm">
                <span className="font-bold text-primary">💡 Pro Tip:</span> The 3-Year plan is our most popular choice with 2 FREE maintenance sessions included!
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Gallery Section */}
      <section id="gallery" className="section-padding bg-gradient-to-b from-white via-teal-50/20 to-cyan-50/20 perspective relative overflow-hidden">
        <GsapGalleryBackground />
        <div className="section-container relative z-10">
          {/* Decorative Top Elements */}
          <motion.div
            className="flex justify-center gap-2 mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.div
              className="w-3 h-3 bg-accent rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="w-3 h-3 bg-accent/60 rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
            />
            <motion.div
              className="w-3 h-3 bg-accent/30 rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
            />
          </motion.div>

          {/* Gallery Heading with Enhanced Design */}
          <motion.div
            className="text-center mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* Decorative lines */}
            <motion.div
              className="flex items-center justify-center gap-4 mb-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.div
                className="h-1.5 flex-1 max-w-xs bg-gradient-to-r from-transparent via-accent/60 to-accent rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="text-accent text-2xl flex-shrink-0"
              >
                ✨
              </motion.div>
              <motion.div
                className="h-1.5 flex-1 max-w-xs bg-gradient-to-l from-transparent via-accent/60 to-accent rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
              />
            </motion.div>

            {/* Main Heading */}
            <motion.div
              className="relative inline-block mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 100 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent/20 via-accent/10 to-transparent rounded-3xl blur-2xl opacity-50 -z-10"
                animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.7, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <h2 className="text-primary text-5xl sm:text-6xl md:text-7xl font-black">
                Our Gallery
              </h2>
            </motion.div>

            {/* Animated Underline */}
            <motion.div
              className="flex justify-center mt-4 mb-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.div
                className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 rounded-full relative overflow-hidden"
                initial={{ width: 0 }}
                whileInView={{ width: 200 }}
                transition={{ duration: 1, delay: 0.4 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 opacity-0"
                  animate={{ x: [-200, 200] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ filter: "blur(8px)" }}
                />
              </motion.div>
            </motion.div>

            {/* Subtitle with Animation */}
            <motion.p
              className="text-lg md:text-xl text-muted-foreground mb-2 px-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              Showcase of our premium car detailing work
            </motion.p>

            {/* Decorative Divider with Icons */}
            <motion.div
              className="flex items-center justify-center gap-3 mt-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.span
                className="text-2xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🚗
              </motion.span>
              <motion.div className="h-1 w-12 bg-gradient-to-r from-accent to-accent/30 rounded-full" />
              <motion.span
                className="text-2xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              >
                ✨
              </motion.span>
              <motion.div className="h-1 w-12 bg-gradient-to-r from-accent/30 to-accent rounded-full" />
              <motion.span
                className="text-2xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              >
                💎
              </motion.span>
            </motion.div>
          </motion.div>

          {/* Animated Guide Indicator */}
          <motion.div
            className="flex justify-center mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.div
              className="text-center text-sm text-muted-foreground font-semibold"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <p className="mb-2">Hover to explore our work</p>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ↓
              </motion.div>
            </motion.div>
          </motion.div>

          {/* 3D Carousel Gallery */}
          <CarouselGallery />

          {/* Stats Section */}
          <motion.div
            className="hidden md:grid mt-16 grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {[
              { icon: "🚗", image: "https://cdn.builder.io/api/v1/image/assets%2Fb4f10bd3dead499f9406b31e932e32c5%2F9495106c16044aeca37a9741623b813c?format=webp&width=800&height=1200", number: "10,000+", label: "Cars Serviced", gradient: "from-blue-500/20 via-cyan-500/10 to-blue-500/5", borderColor: "border-blue-300/50", iconBg: "bg-blue-500/20" },
              { icon: "⭐", image: "https://cdn.builder.io/api/v1/image/assets%2Fb4f10bd3dead499f9406b31e932e32c5%2Fbd9e06988e1547ad9b0ea7a5b80e9b34?format=webp&width=800&height=1200", number: "4.9/5", label: "Average Rating", gradient: "from-yellow-500/20 via-amber-500/10 to-yellow-500/5", borderColor: "border-yellow-300/50", iconBg: "bg-yellow-500/20" },
              { icon: "👥", image: "https://cdn.builder.io/api/v1/image/assets%2Fb4f10bd3dead499f9406b31e932e32c5%2Fa96b1aa95d3a4e0d92772a07e83f598c?format=webp&width=800&height=1200", number: "100%", label: "Customer Satisfied", gradient: "from-green-500/20 via-emerald-500/10 to-green-500/5", borderColor: "border-green-300/50", iconBg: "bg-green-500/20" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 + idx * 0.1, type: "spring", stiffness: 100 }}
                viewport={{ once: false, amount: 0.3 }}
                whileHover={{ y: -10, scale: 1.05, boxShadow: "0 20px 40px -10px rgba(0, 167, 157, 0.15)" }}
                className={`relative overflow-hidden rounded-2xl border-2 ${stat.borderColor} shadow-lg hover:shadow-2xl transition-all p-8 group`}
              >
                {/* Gradient Background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.gradient}`}
                  animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Content */}
                <div className="relative z-10 space-y-4">
                  {/* Icon Container */}
                  <motion.div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center ${stat.iconBg} mx-auto shadow-md group-hover:shadow-lg transition-all`}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: idx * 0.3 }}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                    >
                      {stat.image ? (
                        <img src={stat.image} alt={stat.label} className="w-10 h-10 object-contain" />
                      ) : (
                        <span className="text-4xl">{stat.icon}</span>
                      )}
                    </motion.div>
                  </motion.div>

                  {/* Number */}
                  <motion.p
                    className="text-4xl font-black text-primary text-center leading-tight"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    {stat.number}
                  </motion.p>

                  {/* Label */}
                  <motion.p
                    className="text-center font-semibold text-muted-foreground group-hover:text-foreground transition-colors text-base"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 + idx * 0.1 }}
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    {stat.label}
                  </motion.p>
                </div>

                {/* Animated Border Shine */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Our Services */}
      {/* Why Our Services */}
      <section id="why-services" className="section-padding bg-gradient-to-b from-indigo-50/40 via-white to-orange-50/30 relative overflow-hidden">
        <GsapWhyChooseBackground />
        <div className="section-container relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h2 className="text-primary text-4xl font-black mb-3">Why Choose Our Services?</h2>
            <motion.div
              className="h-1 w-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Professional Equipment",
                description: "Italian-made equipment and premium chemical solutions for perfect results.",
                icon: "🔧",
                image: "https://cdn.builder.io/api/v1/image/assets%2Fb4f10bd3dead499f9406b31e932e32c5%2Fcb32af485bf04b37ba9b29828ef0406c?format=webp&width=800&height=1200",
                color: "from-blue-500 to-cyan-500",
                bg: "from-blue-50 to-cyan-50"
              },
              {
                title: "Trained Technicians",
                description: "Certified professionals with years of expertise in automotive care.",
                icon: "👨‍🔧",
                image: "https://cdn.builder.io/api/v1/image/assets%2Fb4f10bd3dead499f9406b31e932e32c5%2Faa2b980d4f6744f488cdc38eb9ff510e?format=webp&width=800&height=1200",
                color: "from-purple-500 to-pink-500",
                bg: "from-purple-50 to-pink-50"
              },
              {
                title: "Satisfaction Guarantee",
                description: "We stand behind our work with a complete satisfaction guarantee.",
                icon: "✓",
                color: "from-green-500 to-emerald-500",
                bg: "from-green-50 to-emerald-50"
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: idx * 0.15 }}
                viewport={{ once: false, amount: 0.3 }}
                whileHover={{ y: -20, scale: 1.05, transition: { duration: 0.3, type: "spring", stiffness: 200 } }}
              >
                <div className={`bg-gradient-to-br ${item.bg} p-8 rounded-2xl border-3 border-opacity-30 h-full shadow-lg hover:shadow-2xl transition-all relative overflow-hidden group cursor-pointer`}
                  style={{ borderColor: item.color }}
                >
                  {/* Gradient background effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity rounded-2xl`}
                  />

                  <motion.div
                    className="mb-4 inline-block relative"
                    whileHover={{ scale: 1.3, rotate: 20 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ y: 0 }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                      default: { type: "spring", stiffness: 300, damping: 10 }
                    }}
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="w-20 h-20 object-contain" />
                    ) : (
                      <span className="text-6xl">{item.icon}</span>
                    )}
                    {/* Glow effect */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-full blur-2xl opacity-0 group-hover:opacity-30 -z-10`}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>

                  <h3 className="text-primary text-xl font-black mb-4 relative z-10">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed relative z-10">{item.description}</p>

                  {/* Bottom accent line */}
                  <motion.div
                    className={`h-1 bg-gradient-to-r ${item.color} rounded-full mt-6`}
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
                    viewport={{ once: false, amount: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="section-padding bg-gradient-to-b from-orange-50/30 via-white to-indigo-50/30 relative overflow-hidden">
        <GsapFaqBackground />
        <div className="section-container relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h2 className="text-primary text-4xl font-black mb-3">Frequently Asked Questions</h2>
            <motion.div
              className="h-1 w-32 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-full mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            />
          </motion.div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column - Questions 1-5 */}
            <div className="space-y-4">
              {faqs.slice(0, 5).map((faq, idx) => (
                <motion.div
                  key={idx}
                  className="border-3 border-accent/30 rounded-xl overflow-hidden bg-white hover:border-accent/60 transition-all duration-300 group shadow-md hover:shadow-2xl cursor-pointer relative"
                  initial={{ opacity: 0, y: 25, x: -20 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  viewport={{ once: false, amount: 0.3 }}
                  whileHover={{ scale: 1.03, x: 10 }}
                >
                  <button
                    onClick={() =>
                      setExpandedFAQ(expandedFAQ === idx ? null : idx)
                    }
                    className="w-full flex items-center justify-between p-6 hover:bg-gradient-to-r hover:from-accent/5 hover:to-accent/10 transition-all text-left group"
                  >
                    <h3 className="font-bold text-primary pr-4 group-hover:text-accent transition-colors text-lg">
                      {idx + 1}. {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: expandedFAQ === idx ? 180 : 0, scale: expandedFAQ === idx ? 1.1 : 1 }}
                      transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
                    >
                      <ChevronDown className="w-6 h-6 text-accent flex-shrink-0 font-bold group-hover:text-primary transition-colors" />
                    </motion.div>
                  </button>
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={
                      expandedFAQ === idx
                        ? { opacity: 1, height: "auto", y: 0 }
                        : { opacity: 0, height: 0, y: -10 }
                    }
                    transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      className="px-6 pb-6 pt-0 text-muted-foreground border-t-3 border-accent/30 bg-gradient-to-r from-accent/5 to-primary/5 text-base leading-relaxed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {faq.answer}
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Right Column - Questions 6-10 */}
            <div className="space-y-4">
              {faqs.slice(5, 10).map((faq, idx) => (
                <motion.div
                  key={idx + 5}
                  className="border-3 border-accent/30 rounded-xl overflow-hidden bg-white hover:border-accent/60 transition-all duration-300 group shadow-md hover:shadow-2xl cursor-pointer relative"
                  initial={{ opacity: 0, y: 25, x: 20 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  viewport={{ once: false, amount: 0.3 }}
                  whileHover={{ scale: 1.03, x: -10 }}
                >
                  <button
                    onClick={() =>
                      setExpandedFAQ(expandedFAQ === idx + 5 ? null : idx + 5)
                    }
                    className="w-full flex items-center justify-between p-6 hover:bg-gradient-to-r hover:from-accent/5 hover:to-accent/10 transition-all text-left group"
                  >
                    <h3 className="font-bold text-primary pr-4 group-hover:text-accent transition-colors text-lg">
                      {idx + 6}. {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: expandedFAQ === idx + 5 ? 180 : 0, scale: expandedFAQ === idx + 5 ? 1.1 : 1 }}
                      transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
                    >
                      <ChevronDown className="w-6 h-6 text-accent flex-shrink-0 font-bold group-hover:text-primary transition-colors" />
                    </motion.div>
                  </button>
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={
                      expandedFAQ === idx + 5
                        ? { opacity: 1, height: "auto", y: 0 }
                        : { opacity: 0, height: 0, y: -10 }
                    }
                    transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      className="px-6 pb-6 pt-0 text-muted-foreground border-t-3 border-accent/30 bg-gradient-to-r from-accent/5 to-primary/5 text-base leading-relaxed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {faq.answer}
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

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
