import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Franchise", path: "/franchise" },
        { name: "Contact", path: "/contact" },
    ];

    const services = [
        { name: "Ceramic Coating", path: "/services#protection-plans" },
        { name: "Paint Protection Film", path: "/services#paint-protection" },
        { name: "Interior Detailing", path: "/services#interior-detailing" },
        { name: "Car Wash", path: "/services#car-wash" },
        { name: "Steam Cleaning", path: "/services" }
    ];

    const locations = [
        "Gota",
        "Prahlad Nagar",
        "SG Highway",
        "Bodakdev",
        "Thaltej",
        "Navrangpura"
    ];

    return (
        <footer className="bg-[#0B1120] text-gray-300 border-t border-gray-800 relative overflow-hidden text-[11px]">
            {/* Decorative gradient element */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent opacity-70" />

            <div className="section-container relative z-10 py-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">

                    {/* Brand Column */}
                    <div className="space-y-3">
                        <Link to="/" className="inline-block">
                            <div className="flex items-center gap-2">
                                <span className="text-lg font-black text-white tracking-tighter">
                                    KAARWASH<span className="text-accent">24</span>
                                </span>
                            </div>
                        </Link>
                        <p className="leading-tight text-gray-500 max-w-xs">
                            Ahmedabad's #1 Premium Car Care Studio. Studio-grade precision and passion.
                        </p>
                        <div className="flex items-center gap-2">
                            {[
                                { icon: Instagram, href: "https://instagram.com" },
                                { icon: Facebook, href: "https://facebook.com" },
                                { icon: Youtube, href: "https://youtube.com" }
                            ].map((social, idx) => (
                                <motion.a
                                    key={idx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300"
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <social.icon size={12} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-2">
                        <h3 className="text-white font-bold text-xs uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-1">
                            {footerLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-400 hover:text-accent transition-colors flex items-center gap-1.5 group"
                                    >
                                        <span className="w-0.5 h-0.5 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span className="group-hover:translate-x-0.5 transition-transform">{link.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services & Locations */}
                    <div className="space-y-2">
                        <h3 className="text-white font-bold text-xs uppercase tracking-wider">Services</h3>
                        <ul className="space-y-1">
                            {services.slice(0, 4).map((service, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={service.path}
                                        className="text-gray-400 hover:text-accent transition-colors flex items-center gap-1.5 group"
                                    >
                                        <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all text-accent" />
                                        <span>{service.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-2">
                        <h3 className="text-white font-bold text-xs uppercase tracking-wider">Contact</h3>
                        <div className="space-y-1.5">
                            <div className="flex items-start gap-2">
                                <MapPin className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                                <span className="text-gray-400 leading-tight">
                                    Kaarwash24 Studio, Gota,<br />
                                    Ahmedabad, Gujarat 380061
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
                                <a href="tel:+917480011800" className="text-gray-400 hover:text-white transition-colors">
                                    +91 74800 11800
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-accent shrink-0" />
                                <span className="text-gray-400">9:00 AM - 8:00 PM</span>
                            </div>
                        </div>

                        {/* Service Areas Tag Cloud - Minimal */}
                        <div className="pt-2 mt-2 border-t border-gray-800">
                            <div className="flex flex-wrap gap-1">
                                {locations.slice(0, 3).map((area, idx) => (
                                    <span key={idx} className="text-[9px] px-1 py-0.5 bg-gray-800/50 rounded text-gray-500">
                                        {area}
                                    </span>
                                ))}
                                <span className="text-[9px] px-1 py-0.5 text-gray-600">+more</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-3 flex flex-col md:flex-row justify-between items-center gap-2">
                    <p className="text-gray-600 text-[10px]">
                        &copy; {currentYear} Kaarwash24.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link to="#" className="text-[10px] text-gray-600 hover:text-white transition-colors">Privacy</Link>
                        <Link to="#" className="text-[10px] text-gray-600 hover:text-white transition-colors">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
