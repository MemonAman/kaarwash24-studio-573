import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Smartphone, Shield, Zap, Play, Instagram, Facebook, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import { useInView } from "@/hooks/use-in-view";
import { AnimatedCard, AnimatedButton, AnimatedIconHover, AnimatedSlideIn } from "@/components/animated";
import { FeatureSteps } from "@/components/ui/feature-section";
import WordFlickAnimation from "@/components/WordFlickAnimation";
import GsapBackground from "@/components/GsapBackground";
import GsapBubblesBackground from "@/components/GsapBubblesBackground";

export default function Home() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const aboutSectionRef = useRef<HTMLDivElement>(null);

  // Refs for section headings with scroll animations
  const aboutHeadingRef = useInView();
  const servicesHeadingRef = useInView();
  const whyChooseHeadingRef = useInView();
  const howItWorksHeadingRef = useInView();
  const seoHeadingRef = useInView();

  // Autoplay video when About section comes into view
  useEffect(() => {
    const aboutSection = aboutSectionRef.current;
    if (!aboutSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && videoRef.current) {
          videoRef.current.play();
        } else if (!entry.isIntersecting && videoRef.current) {
          videoRef.current.pause();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(aboutSection);

    return () => {
      observer.unobserve(aboutSection);
    };
  }, []);

  const services = [
    {
      title: "Ceramic Coating",
      description:
        "Advanced paint protection with nano-ceramic technology for long-lasting shine and durability.",
      icon: "🛡️",
    },
    {
      title: "Interior Detailing",
      description:
        "Complete interior deep clean including upholstery, carpets, and air purification.",
      icon: "🧹",
    },
    {
      title: "Deep Cleaning",
      description:
        "Professional-grade cleaning that removes hidden grime and contaminants from every surface.",
      icon: "💎",
    },
  ];

  const locations = [
    "Gota",
    "Prahlad Nagar",
    "SG Highway",
    "Bodakdev",
    "Thaltej",
    "Navrangpura",
  ];

  const whyChooseUs = [
    {
      title: "Seamless Experience",
      description: "Book online or via WhatsApp with instant confirmation",
      icon: (
        <svg id="Layer_1" height="32" viewBox="0 0 64 64" width="32" xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" className="w-8 h-8">
          <g fill="#a2b4cc">
            <path d="m32 54a22 22 0 0 1 -15.4-37.714l1.4 1.428a20.009 20.009 0 0 0 18.763 33.716l.474 1.943a22.092 22.092 0 0 1 -5.237.627z" />
            <path d="m47.4 47.714-1.4-1.428a20.009 20.009 0 0 0 -18.763-33.716l-.474-1.943a22.02 22.02 0 0 1 27.237 21.373 21.831 21.831 0 0 1 -6.6 15.714z" />
            <path d="m9.862 53.7a31.007 31.007 0 0 1 34.538-50.12l-.8 1.832a29 29 0 0 0 -32.31 46.888z" />
            <path d="m32 63a30.781 30.781 0 0 1 -12.4-2.58l.8-1.832a29 29 0 0 0 32.31-46.888l1.428-1.4a31 31 0 0 1 -22.138 52.7z" />
          </g>
          <rect fill="#62b3a2" height="5" rx="1" width="5" x="15" y="14.5" />
          <rect fill="#d98288" height="5" rx="1" width="5" x="51" y="8.5" />
          <rect fill="#6f9ede" height="5" rx="1" width="5" x="8" y="50.5" />
          <rect fill="#f2c649" height="5" rx="1" width="5" x="44" y="44.5" />
          <circle cx="32" cy="32" fill="#a1c7f8" r="11" />
          <circle cx="32" cy="28" fill="#cc9e66" r="3" />
          <path d="m37.5 34v5.11a8.948 8.948 0 0 1 -11 0v-5.11a3.009 3.009 0 0 1 3-3h5a3.009 3.009 0 0 1 3 3z" fill="#5886c4" />
        </svg>
      ),
    },
    {
      title: "Studio-Grade Protection",
      description: "Premium products and advanced techniques for lasting care",
      icon: (
        <svg id="Layer_1" height="32" viewBox="0 0 512 512" width="32" xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" className="w-8 h-8">
          <path d="m256 0a30.281 30.281 0 0 0 -30.247 30.24v14.921h-126.346a31.032 31.032 0 0 0 -31 31v245.3a31.034 31.034 0 0 0 31 31h81.654l-27.361 53.449h-31.868a12 12 0 1 0 0 24h19.581l-33.083 64.619a12 12 0 1 0 21.36 10.944l38.691-75.56h175.238l38.677 75.56a12.013 12.013 0 0 0 10.694 6.527 12.013 12.013 0 0 0 10.68-17.474l-33.09-64.616h19.581a12 12 0 1 0 0-24h-31.869l-27.36-53.45h81.647a31.037 31.037 0 0 0 31.011-31v-245.302a31.035 31.035 0 0 0 -31.011-31h-126.339v-14.921a30.28 30.28 0 0 0 -30.24-30.237zm75.332 405.91h-150.671l27.368-53.45h95.942zm-81.583-375.673a6.248 6.248 0 0 1 12.5 0v14.924h-12.5zm1.472 283.582c-30.169-13.081-56.2-37.4-73.317-68.467-19.081-34.647-25.532-74.81-18.646-116.13a12.018 12.018 0 0 1 12.742-9.994c38.019 2.865 61.98-6.858 73.224-29.718a12 12 0 0 1 21.532 0c11.251 22.86 35.212 32.583 73.231 29.718a12 12 0 0 1 12.737 9.994c6.894 41.32.443 81.483-18.638 116.13-17.109 31.069-43.149 55.386-73.317 68.467a11.98 11.98 0 0 1 -9.551 0zm-69.721-170.131c33.4.529 58.344-8.6 74.5-27.218 16.152 18.617 41.113 27.747 74.5 27.218 7.672 71.932-31.561 124.825-74.5 145.906-42.949-21.081-82.183-73.974-74.5-145.906zm61.6 90.4-31.476-28.1a12 12 0 1 1 15.976-17.908l21.939 19.589 33.4-42.585a12 12 0 1 1 18.889 14.809l-41.3 52.65a12 12 0 0 1 -8.38 4.544 10.46 10.46 0 0 1 -1.057.043 11.971 11.971 0 0 1 -7.991-3.044z" fillRule="evenodd" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: "Beyond-the-Surface",
      description: "Precision detailing that goes beyond standard car wash",
      icon: (
        <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 511.998 511.998" className="w-8 h-8">
          <g>
            <g>
              <path d="M235.229,333.846c-7.711-7.71-20.257-7.709-27.966,0c-7.71,7.71-7.71,20.256,0,27.966 c3.854,3.856,8.919,5.783,13.983,5.783c5.065,0,10.129-1.928,13.984-5.783C242.94,354.102,242.94,341.556,235.229,333.846z M224.573,351.156c-1.835,1.834-4.819,1.835-6.654,0c-1.835-1.835-1.835-4.819,0-6.653c1.835-1.835,4.819-1.835,6.654,0 C226.408,346.338,226.408,349.323,224.573,351.156z" fill="currentColor" />
            </g>
          </g>
          <g>
            <g>
              <path d="M385.87,154.761c-2.345-8.188-7.74-14.975-15.192-19.11c-7.451-4.133-16.063-5.118-24.254-2.774 c-8.19,2.346-14.975,7.742-19.1,15.188c-4.142,7.458-7.436,15.36-9.79,23.485c-0.014,0.049-0.021,0.097-0.034,0.147 c-0.035,0.131-0.065,0.262-0.093,0.396c-0.027,0.129-0.052,0.257-0.072,0.386c-0.008,0.052-0.022,0.101-0.029,0.155l-3.178,23.422 c-4.87,0.248-11.575,1.307-18.889,4.556c-22.763,10.112-33.046,33.308-37.664,50.987c-1.052,4.027,1.359,8.143,5.386,9.195 c0.638,0.167,1.279,0.246,1.909,0.246c3.346,0,6.401-2.245,7.285-5.632c12.71-48.656,45.967-44.382,47.32-44.185 c2.005,0.326,4.06-0.173,5.693-1.383c1.634-1.21,2.709-3.028,2.982-5.042l4.009-29.54c2.029-6.869,4.83-13.555,8.344-19.883 c2.177-3.929,5.753-6.774,10.07-8.011c4.319-1.236,8.863-0.716,12.794,1.464c3.931,2.181,6.777,5.76,8.014,10.079 c1.237,4.318,0.716,8.859-1.465,12.789c-7.017,12.653-7.22,37.648-7.22,40.42c-0.001,0.231-0.207,23.383-8.596,46.315 c-10.663,29.145-29.142,43.923-54.924,43.923h-63.548c-27.19,0-44.485-15.93-54.206-29.293 c-12.389-17.03-19.785-40.345-19.785-62.37V108.804c0-7.609,6.19-13.798,13.799-13.798c3.682,0,7.15,1.437,9.759,4.04 c2.605,2.605,4.04,6.07,4.04,9.758v56.572c0,4.161,3.374,7.535,7.535,7.535c4.162,0,7.535-3.374,7.535-7.535v-56.572V65.602 c0-7.609,6.19-13.798,13.799-13.798c3.687,0,7.154,1.435,9.759,4.04c2.605,2.605,4.04,6.07,4.04,9.759v90.844 c0,4.161,3.374,7.535,7.535,7.535c4.162,0,7.535-3.374,7.535-7.535V65.602V32.336c0-7.609,6.194-13.799,13.808-13.799 c3.687,0,7.153,1.435,9.752,4.034c2.609,2.615,4.046,6.084,4.046,9.765v26.864v104.19c0,4.162,3.374,7.535,7.535,7.535 s7.535-3.374,7.535-7.535V59.201c0-7.609,6.186-13.799,13.79-13.799c3.687,0,7.154,1.435,9.759,4.04 c2.605,2.605,4.04,6.07,4.04,9.758v75.6c0,4.162,3.374,7.535,7.535,7.535c4.162,0,7.535-3.374,7.535-7.535V59.201 c0-7.713-3.002-14.963-8.455-20.415c-5.452-5.452-12.702-8.455-20.415-8.455c-4.99,0-9.69,1.274-13.79,3.513v-1.509 c0-7.7-3-14.948-8.455-20.416c-5.452-5.452-12.702-8.454-20.415-8.454c-15.924,0-28.879,12.951-28.879,28.87v7.89 c-4.185-2.282-8.898-3.493-13.798-3.493c-15.919,0-28.87,12.951-28.87,28.869v17.831c-4.187-2.284-8.902-3.497-13.798-3.497 c-15.919,0-28.87,12.951-28.87,28.869v101.891c0,25.469,8.263,51.433,22.669,71.236c16.653,22.893,40.232,35.499,66.394,35.499 h63.548c32.31,0,56.196-18.609,69.076-53.816c9.286-25.379,9.509-50.372,9.514-51.458c0.004-9.108,1.454-26.161,5.327-33.146 C387.229,171.562,388.215,162.95,385.87,154.761z" fill="currentColor" />
            </g>
          </g>
          <g>
            <g>
              <path d="M345.643,383.292c-4.066-0.879-8.079,1.705-8.959,5.772c-0.879,4.068,1.704,8.078,5.772,8.958 c18.234,3.945,33.244,9.109,43.408,14.934c8.458,4.848,13.309,10.096,13.309,14.399c0,6.052-10.154,16.167-38.771,24.752 c-27.781,8.334-64.86,12.925-104.401,12.925c-45.32,0-87.359-6.05-115.338-16.599c-3.894-1.468-8.241,0.498-9.71,4.393 c-1.468,3.893,0.498,8.24,4.393,9.709c29.612,11.164,73.589,17.568,120.654,17.568c40.968,0,79.584-4.816,108.732-13.561 c32.39-9.717,49.511-23.268,49.511-39.187C414.243,401.929,371.262,388.834,345.643,383.292z" fill="currentColor" />
            </g>
          </g>
          <g>
            <g>
              <path d="M174.391,389.24c-0.893-4.065-4.91-6.635-8.977-5.742c-25.268,5.553-67.657,18.634-67.657,43.857 c0,7.525,3.82,14.563,11.354,20.917c1.414,1.193,3.139,1.775,4.854,1.775c2.144,0,4.274-0.91,5.764-2.678 c2.683-3.182,2.279-7.935-0.902-10.619c-2.737-2.308-5.999-5.812-5.999-9.396c0-8.397,17.26-20.664,55.821-29.138 C172.713,397.324,175.284,393.305,174.391,389.24z" fill="currentColor" />
            </g>
          </g>
          <g>
            <g>
              <path d="M465.629,379.532c-27.388-12.119-65.469-21.55-110.127-27.274c-4.131-0.529-7.904,2.388-8.433,6.517 c-0.529,4.127,2.388,7.903,6.516,8.433c98.486,12.624,143.343,40.029,143.343,60.149c0,20.019-40.623,41.089-103.49,53.677 c-4.081,0.817-6.727,4.787-5.909,8.868c0.717,3.582,3.863,6.057,7.381,6.057c0.49,0,0.988-0.048,1.487-0.148 c33.778-6.764,62.024-16.009,81.687-26.738c22.504-12.279,33.914-26.314,33.914-41.717 C512,409.236,496.399,393.145,465.629,379.532z" fill="currentColor" />
            </g>
          </g>
          <g>
            <g>
              <path d="M371.18,492.67c-0.588-4.12-4.404-6.987-8.525-6.394c-33.39,4.768-69.273,7.187-106.655,7.187 c-141.984-0.001-240.929-34.841-240.929-66.108c0-11.62,14.715-24.495,40.371-35.326c28.111-11.867,67.227-20.873,113.117-26.044 c4.135-0.466,7.11-4.197,6.644-8.332s-4.191-7.108-8.331-6.644C86.2,360.099,0,384.929,0,427.354 c0,23.636,27.03,44.141,78.167,59.298c47.605,14.109,110.76,21.88,177.833,21.88c38.092,0,74.693-2.469,108.786-7.337 C368.906,500.606,371.769,496.789,371.18,492.67z" fill="currentColor" />
            </g>
          </g>
          <g>
            <g>
              <path d="M323.452,320.099c-4.162,0-7.535,3.374-7.535,7.535v37.907c-10.602,6.483-46.959,25.726-91.093,15.815 c-9.765-2.198-19.413-5.719-28.739-10.483v-54.845c0-4.163-3.374-7.535-7.535-7.535c-4.162,0-7.535,3.374-7.535,7.535v59.37 c0,2.741,1.488,5.266,3.886,6.593c11.772,6.516,24.091,11.249,36.618,14.069c10.017,2.25,19.64,3.186,28.734,3.186 c44.401,0,76.024-22.364,77.607-23.506c1.964-1.417,3.128-3.69,3.128-6.112v-41.994 C330.987,323.472,327.613,320.099,323.452,320.099z" fill="currentColor" />
            </g>
          </g>
          <g>
            <g>
              <path d="M314.577,388.52c-4.162,0-7.535,3.374-7.535,7.535v28.687c-5.078,3.209-16.222,9.467-30.898,13.128 c-25.646,6.395-49.576,2.029-71.184-12.976V401.08c0-4.163-3.374-7.536-7.535-7.536c-4.161,0-7.535,3.374-7.535,7.535v27.669 c0,2.375,1.12,4.612,3.021,6.034c21.373,15.989,42.747,20.943,61.028,20.943c9.625,0,18.393-1.373,25.852-3.233 c23.174-5.778,38.654-17.226,39.302-17.71c1.902-1.423,3.021-3.659,3.021-6.034v-32.693 C322.112,391.894,318.739,388.52,314.577,388.52z" fill="currentColor" />
            </g>
          </g>
        </svg>
      ),
    },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Book Online or WhatsApp",
      description: "Schedule your service at your convenience",
    },
    {
      step: "2",
      title: "Choose Service & Slot",
      description: "Select from our menu of services and pick a time",
    },
    {
      step: "3",
      title: "Expert Arrives with Equipment",
      description: "Our trained professional brings everything needed",
    },
    {
      step: "4",
      title: "Car Leaves Spotless",
      description: "Professional results with meticulous attention to detail",
    },
  ];

  const trustItems = [
    "10,000+ Cars Serviced",
    "Trained & Verified Professionals",
    "Premium Products & Tools",
    "Safe for Luxury & Daily Cars",
  ];

  return (
    <div className="bg-white">
      <Header />

      {/* Hero Section - Full Width Video Background */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Video Background - Decorative */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="https://cdn.builder.io/o/assets%2Ff476a1321a69442d9864727d84d3f7a3%2F266d1ec51ff846b78d7c124bdbc66f6a?alt=media&token=b9666e1c-c9ce-4bcc-bbab-c8047b930b7b&apiKey=f476a1321a69442d9864727d84d3f7a3" type="video/mp4" />
        </video>

        {/* Dark Gradient Overlay - Subtle for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/35 to-black/30 z-10" />

        {/* Hero Content - Centered */}
        <div className="section-container relative z-20 flex items-center justify-center">
          <div className="w-full max-w-4xl space-y-8 text-center">
            {/* Main Headline with Word-by-Word Animation - Centered */}
            <motion.h1
              initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-white drop-shadow-lg"
            >
              {["Not Just a", "Car Wash.", "A Micro-Detailing", "Studio for", "Car Care"].map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.12,
                    duration: 0.6,
                  }}
                  className={`inline-block mx-2 ${index === 1 ? "text-accent" : ""}`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Word Flick Animation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8"
            >
              <WordFlickAnimation
                words={[
                  "Premium Car Care",
                  "Professional Detailing",
                  "Ceramic Coating",
                  "Interior Perfection",
                  "Spotless Results"
                ]}
                speed={80}
                skipDelay={20}
                textColor="text-white"
                className="text-3xl md:text-4xl lg:text-5xl"
              />
            </motion.div>

            {/* Divider Line */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 80, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="h-1 bg-accent drop-shadow-md mx-auto"
            />

            {/* Subtitle with Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="text-lg md:text-xl text-white/95 drop-shadow-md leading-relaxed"
            >
              Premium car detailing, ceramic coating, and deep cleaning in Ahmedabad
            </motion.div>

            {/* CTA Buttons with Stagger Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-6 justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.6,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                }}
              >
                <Link
                  to="/services"
                  className="relative overflow-hidden px-8 py-3 bg-accent text-accent-foreground font-bold rounded-lg hover:bg-opacity-90 transition-all duration-300 text-center border-2 border-accent shadow-lg hover:shadow-xl inline-block uppercase text-sm tracking-wide hover:scale-105 btn-hover-effect"
                >
                  Book a Car Wash
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.8,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                }}
              >
                <a
                  href="https://wa.me/"
                  className="relative overflow-hidden px-8 py-3 bg-white/90 text-primary font-bold rounded-lg hover:bg-white transition-all duration-300 text-center shadow-lg hover:shadow-xl inline-block uppercase text-sm tracking-wide hover:scale-105 btn-hover-effect"
                >
                  Get a Free Quote on WhatsApp
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Car Brand Logo Showcase - Horizontal Scrolling */}
      <section className="py-4 sm:py-6 md:py-8 bg-white border-y border-border overflow-hidden">
        <style>{`
          @keyframes scroll-logos {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-100%);
            }
          }

          .logo-scroll-container {
            display: flex;
            animation: scroll-logos 30s linear infinite;
            gap: 1rem;
          }

          .logo-scroll-container:hover {
            animation-play-state: paused;
          }

          .logo-item {
            flex-shrink: 0;
            width: 60px;
            height: 60px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: white;
            border-radius: 8px;
          }

          @media (min-width: 640px) {
            .logo-item {
              width: 80px;
              height: 80px;
            }
            .logo-scroll-container {
              gap: 2rem;
            }
          }

          .logo-item img {
            max-width: 85%;
            max-height: 85%;
            object-fit: contain;
          }
        `}</style>

        <div className="section-container">
          <h2 className="text-center text-gray-600 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-4 sm:mb-6 px-2">Trusted by premium automotive brands</h2>

          <div className="relative">
            <div className="overflow-hidden">
              <div className="logo-scroll-container">
                {/* Logos in exact user-specified order */}
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F103b991813e94b3caf6f7e9932cbbd1e?format=webp&width=200&height=200" alt="Aston Martin" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fcb47b2760ea04eb9b7d0a079787a2246?format=webp&width=200&height=200" alt="Fiat" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F107189c49ba641899a07919461e07a89?format=webp&width=200&height=200" alt="Land Rover" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fdc723d177f0949f3ae355d0d24b80588?format=webp&width=200&height=200" alt="Lexus" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F00ab9ff1ed0a4055b812ab4c39afd017?format=webp&width=200&height=200" alt="Lamborghini" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F4cece810891148648f330351248dfb52?format=webp&width=200&height=200" alt="Mini" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fa13f045e5d8f4672bb24b71084c20830?format=webp&width=200&height=200" alt="Mitsubishi" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F81698562750d4e269e6d02163ae2d958?format=webp&width=200&height=200" alt="Porsche" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F51a8683090d74046881a408b88d9b304?format=webp&width=200&height=200" alt="Volvo" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fc8d17cf0ebe441fe8a397fba7634e267?format=webp&width=200&height=200" alt="Jaguar" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fba15753c2703409dbf487e63592d272a?format=webp&width=200&height=200" alt="Skoda" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F69bc8a48d4b24a6a95b7256b28ec6925?format=webp&width=200&height=200" alt="Nissan" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fec0e968e14924c6e8b14e94e94d038ae?format=webp&width=200&height=200" alt="MG Hector" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F978b3c810bf94663ad65a01db4bbc63d?format=webp&width=200&height=200" alt="Mercedes" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F27c11137df1c41ff9a812a655b483235?format=webp&width=200&height=200" alt="Kia" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F63def26000d84fa288d582bef8bbad44?format=webp&width=200&height=200" alt="Toyota" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Ff476a1321a69442d9864727d84d3f7a3%2F243167050d6243a4adf449ed5ce913ab?format=webp&width=800&height=1200" alt="Hyundai" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F36ea193d90334f3ca16e8e138c358842?format=webp&width=200&height=200" alt="Ford" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fea6f0a777e8f41a0a4cee2d3fcdc0fed?format=webp&width=200&height=200" alt="BMW" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Ff476a1321a69442d9864727d84d3f7a3%2F8fa60f4369eb4ff0b242411593774a9b?format=webp&width=800&height=1200" alt="Audi" />
                </div>

                {/* Duplicate set for seamless scrolling */}
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F103b991813e94b3caf6f7e9932cbbd1e?format=webp&width=200&height=200" alt="Aston Martin" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fcb47b2760ea04eb9b7d0a079787a2246?format=webp&width=200&height=200" alt="Fiat" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F107189c49ba641899a07919461e07a89?format=webp&width=200&height=200" alt="Land Rover" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fdc723d177f0949f3ae355d0d24b80588?format=webp&width=200&height=200" alt="Lexus" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F00ab9ff1ed0a4055b812ab4c39afd017?format=webp&width=200&height=200" alt="Lamborghini" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F4cece810891148648f330351248dfb52?format=webp&width=200&height=200" alt="Mini" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fa13f045e5d8f4672bb24b71084c20830?format=webp&width=200&height=200" alt="Mitsubishi" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F81698562750d4e269e6d02163ae2d958?format=webp&width=200&height=200" alt="Porsche" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F51a8683090d74046881a408b88d9b304?format=webp&width=200&height=200" alt="Volvo" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fc8d17cf0ebe441fe8a397fba7634e267?format=webp&width=200&height=200" alt="Jaguar" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fba15753c2703409dbf487e63592d272a?format=webp&width=200&height=200" alt="Skoda" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F69bc8a48d4b24a6a95b7256b28ec6925?format=webp&width=200&height=200" alt="Nissan" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fec0e968e14924c6e8b14e94e94d038ae?format=webp&width=200&height=200" alt="MG Hector" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F978b3c810bf94663ad65a01db4bbc63d?format=webp&width=200&height=200" alt="Mercedes" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F27c11137df1c41ff9a812a655b483235?format=webp&width=200&height=200" alt="Kia" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F63def26000d84fa288d582bef8bbad44?format=webp&width=200&height=200" alt="Toyota" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Ff476a1321a69442d9864727d84d3f7a3%2F243167050d6243a4adf449ed5ce913ab?format=webp&width=800&height=1200" alt="Hyundai" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2F36ea193d90334f3ca16e8e138c358842?format=webp&width=200&height=200" alt="Ford" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Fe7bf5ada70e84c81a64af294fa0bf519%2Fea6f0a777e8f41a0a4cee2d3fcdc0fed?format=webp&width=200&height=200" alt="BMW" />
                </div>
                <div className="logo-item">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2Ff476a1321a69442d9864727d84d3f7a3%2F8fa60f4369eb4ff0b242411593774a9b?format=webp&width=800&height=1200" alt="Audi" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="hidden md:block bg-accent text-accent-foreground py-8 md:py-12">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {trustItems.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1" />
                <p className="font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding relative overflow-hidden" ref={aboutSectionRef}>
        <GsapBackground className="opacity-60" />
        <div className="section-container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center">
            {/* About Text */}
            <motion.div
              className="space-y-8 order-2 md:order-1"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <motion.h2
                ref={aboutHeadingRef}
                className="text-primary relative inline-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                About Kaarwash24
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-accent rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: false, amount: 0.3 }}
                />
              </motion.h2>

              {/* Google Reviews Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
                className="space-y-4"
              >
                <motion.div
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <span className="text-xl font-bold text-primary">⭐ 4.9/5</span>
                  <span className="text-sm text-muted-foreground">Based on 500+ Google Reviews</span>
                </motion.div>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    {
                      author: "Rajesh Kumar",
                      text: "Exceptional service! My car looks brand new. Highly recommended.",
                      rating: 5
                    },
                    {
                      author: "Priya Patel",
                      text: "Professional team with attention to detail. Worth every penny!",
                      rating: 5
                    },
                    {
                      author: "Amit Singh",
                      text: "Best detailing service in Ahmedabad. Very satisfied!",
                      rating: 5
                    }
                  ].map((review, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                      viewport={{ once: false, amount: 0.3 }}
                      className="p-3 bg-accent/5 rounded-lg border border-accent/20"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-sm text-primary">{review.author}</p>
                        <div className="flex gap-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <span key={i} className="text-accent text-xs">⭐</span>
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground italic">"{review.text}"</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Professional Video */}
            <motion.div
              className="aspect-video md:aspect-square rounded-2xl overflow-hidden order-1 md:order-2 shadow-2xl bg-black relative group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              {/* Animated border glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-accent/20 via-transparent to-transparent pointer-events-none z-10" />

              <motion.video
                ref={videoRef}
                muted
                loop
                controls
                className="w-full h-full object-cover"
                poster="https://cdn.builder.io/api/v1/image/assets%2F2a92de0ab0c549cdac7a1a24ef765bc2%2Fbd41da2d7927498a8de26a21f1379294?format=webp&width=800&height=1200"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                aria-label="Kaarwash24 car detailing process video"
              >
                <source
                  src="https://cdn.builder.io/o/assets%2F2a92de0ab0c549cdac7a1a24ef765bc2%2F4372b64b305744138e15575488e98285?alt=media&token=5edcb293-1ebe-47cd-9561-1550fc5700e5&apiKey=2a92de0ab0c549cdac7a1a24ef765bc2"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </motion.video>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview - Detailing Process Animation */}
      <FeatureSteps
        features={[
          {
            step: "Step 1",
            title: "Ceramic Coating",
            content: "We use advanced polishing techniques with premium products to remove swirls, scratches, and oxidation from your car's paint. Our trained technicians ensure a mirror-like finish.",
            image: "https://cdn.builder.io/api/v1/image/assets%2F2a92de0ab0c549cdac7a1a24ef765bc2%2Fe480ad5df084492095181b410fdbc87f?format=webp&width=800&height=1200"
          },
          {
            step: "Step 2",
            title: "Interior Detailing",
            content: "Our state-of-the-art steam cleaning technology penetrates deep into carpets and upholstery, removing dirt, allergens, and stubborn stains without harsh chemicals.",
            image: "https://cdn.builder.io/api/v1/image/assets%2F2a92de0ab0c549cdac7a1a24ef765bc2%2F077e6eda062d465fa3b2a76b27c2ff20?format=webp&width=800&height=1200"
          },
          {
            step: "Step 3",
            title: "Deep Cleaning",
            content: "Specialized cleaning for your wheels and tires using precision tools. We remove brake dust and road grime while protecting the wheel finish with protective coatings.",
            image: "https://cdn.builder.io/api/v1/image/assets%2F2a92de0ab0c549cdac7a1a24ef765bc2%2F637efeea06ec410a979b3d172ee7a8f9?format=webp&width=800&height=1200"
          }
        ]}
        title="Our Detailing Process"
        autoPlayInterval={5000}
      />

      {/* View All Services Button */}
      <section className="py-8 bg-secondary/30">
        <div className="section-container">
          <div className="text-center">
            <Link to="/services" className="btn-accent">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding relative overflow-hidden">
        <GsapBackground className="opacity-50" />
        <div className="section-container relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: false, amount: 0.3 }}
              className="mb-8 flex justify-center"
            >
              <div className="inline-block px-6 py-3 bg-accent/15 border-2 border-accent rounded-full">
                <span className="text-accent font-bold text-sm tracking-widest uppercase">WHY CHOOSE US?</span>
              </div>
            </motion.div>
            <h2 ref={whyChooseHeadingRef} className="text-primary mb-4" style={{ animationDuration: "1900ms" }}>Fast. Flawless. Spotless.</h2>
            <p className="text-lg text-muted-foreground">
              Why Kaarwash24 is Ahmedabad's preferred choice
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <AnimatedCard
                key={index}
                delay={index}
                className="p-8 bg-gradient-to-br from-accent/5 to-primary/5 rounded-xl border border-border"
              >
                <AnimatedIconHover className="text-accent mb-4">
                  {item.icon}
                </AnimatedIconHover>
                <h3 className="text-primary mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding relative overflow-hidden bg-primary/5">
        <GsapBubblesBackground />
        <div className="section-container relative z-10">
          <div className="text-center mb-16">
            <h2 ref={howItWorksHeadingRef} className="text-primary mb-4" style={{ animationDuration: "1900ms" }}>How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Simple, transparent, and hassle-free process
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8 relative">
              {/* Vertical connecting line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-accent via-accent/50 to-transparent opacity-30" />

              {howItWorks.map((item, index) => (
                <AnimatedCard
                  key={index}
                  delay={index}
                  className="relative flex gap-8 items-start p-8 bg-white rounded-xl border border-border hover:border-accent/50 hover:shadow-lg transition-all group"
                >
                  {/* Step Number Circle with animation */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-accent text-accent-foreground font-bold text-xl shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300 group-hover:bg-primary">
                      {item.step}
                    </div>
                    {/* Pulse ring effect on hover */}
                    <div className="absolute inset-0 rounded-full border-2 border-accent opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-primary font-bold text-lg mb-2 group-hover:text-accent transition-colors duration-300">{item.title}</h3>
                    <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">{item.description}</p>
                  </div>

                  {/* Animated background shine effect on hover */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </AnimatedCard>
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
