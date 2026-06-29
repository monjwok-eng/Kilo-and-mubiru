import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Search, 
  Menu, 
  X, 
  ArrowRight, 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  ShieldCheck, 
  Award, 
  Users2,
  Construction,
  LayoutDashboard,
  ChevronDown
} from 'lucide-react';

const tours = [
  { title: "The Kingsford", desc: "4 Bed | 2 Bath | 2 Car\nHamptons Facade", img: "https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/1.%20Marketing/5.%20Assets%2c%20Tools%2c%20Brand/Website%20Imagery/Videos/Youtube%20Thumbnails/Youtube%20Thumbnails%202.0%20(3).png", videoUrl: "https://www.youtube-nocookie.com/embed/OvFwnuLq0wE" },
  { title: "The Menai", desc: "4 Bed | 2.5 Bath | 2 Car\nTraditional Facade", img: "https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/1.%20Marketing/5.%20Assets%2c%20Tools%2c%20Brand/Website%20Imagery/Videos/Youtube%20Thumbnails/Youtube%20Thumbnails_Tour%20the%20Menai.png", videoUrl: "https://www.youtube-nocookie.com/embed/T1otCAiFuWA" },
  { title: "Custom Home", desc: "4 Bed | 2 Bath | 2 Car\nCustom Facade", img: "https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/Youtube%20Thumbnails%202.0%20(1).png", videoUrl: "https://www.youtube-nocookie.com/embed/dO8eC1h17yA" },
  { title: "The Fairview", desc: "4 Bed | 2 Bath | 2 Car\nCoastal Facade", img: "https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/1.%20Marketing/5.%20Assets%2c%20Tools%2c%20Brand/Website%20Imagery/Videos/Youtube%20Thumbnails/Youtube%20Thumbnails%202.0%20(2).png", videoUrl: "https://www.youtube-nocookie.com/embed/e-txDjJWeNI" },
  { title: "Custom Home", desc: "4 Bed | 2 Bath | 2 Car\nCustom Design", img: "https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/Homepage_YouTube%20Cover_Custom%20Tour.png", videoUrl: "https://www.youtube-nocookie.com/embed/ReP_B7EQ6d8" },
  { title: "Custom Home", desc: "4 Bed | 2 Bath | 2 Car\nCustom Design", img: "https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/Homepage_YouTube%20Cover_Custom.png", videoUrl: "https://www.youtube-nocookie.com/embed/NN1woF2qdbc" }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const [showAllTours, setShowAllTours] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavItem = ({ label, href, subItems, className }: { label: string; href: string; subItems?: { label: string; href: string }[], className?: string }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div 
        className="relative group py-2"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <a 
          href={href} 
          className={`flex items-center gap-1 text-[15px] font-medium transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-blue-700 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left ${isOpen ? 'text-blue-700' : 'text-black hover:text-blue-700'} ${className || ''}`}
        >
          {label}
          {subItems && <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-700' : 'text-slate-400'}`} />}
        </a>
        
        {subItems && (
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10, transition: { duration: 0.15 } }}
                className="absolute left-0 top-full pt-6 w-[280px] z-50 hidden lg:block"
              >
                <div className="bg-white shadow-[0_40px_60px_-15px_rgba(0,0,0,0.15)] py-4 flex flex-col relative border border-slate-100 before:absolute before:top-0 before:left-0 before:w-full before:h-[2px] before:bg-blue-700 font-sans">
                  {subItems.map((item, idx) => (
                    <a 
                      key={idx} 
                      href={item.href}
                      className="px-8 py-3.5 text-[15px] font-medium text-black hover:text-blue-700 hover:bg-slate-50/80 transition-all duration-300 flex items-center justify-between group/link"
                    >
                      <span className="group-hover/link:translate-x-1 transition-transform duration-300">{item.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-4 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300 text-blue-700" />
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    );
  };

  const MobileNavItem = ({ label, href, subItems }: { label: string; href: string; subItems?: { label: string; href: string }[] }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="border-b border-slate-100 last:border-0 overflow-hidden">
        <div className="flex items-center justify-between py-4">
          <a href={href} onClick={() => !subItems && setIsMenuOpen(false)} className="text-xl font-display font-medium text-brand-950">{label}</a>
          {subItems && (
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 -mr-2">
              <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-700' : 'text-slate-400'}`} />
            </button>
          )}
        </div>
        {subItems && (
          <motion.div
            initial={false}
            animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
            className="overflow-hidden"
          >
            <div className="pb-4 flex flex-col gap-3 pl-4 border-l-2 border-slate-100 ml-1 mt-1">
              {subItems.map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-500 py-1 hover:text-blue-700 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-brand-warm font-sans text-brand-950 selection:bg-blue-100">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 bg-white py-5 ${isScrolled ? 'shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)]' : 'border-b border-slate-100'}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-8 flex justify-between items-center">
          {/* Logo Area */}
          <div className="flex-shrink-0">
            <a href="/" className="flex flex-col group">
              <span className="font-display text-4xl font-black tracking-tighter leading-none italic text-brand-950 group-hover:text-blue-700 transition-colors mb-2">
                K&M
              </span>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400 group-hover:text-slate-600 transition-colors">
                Consultancy Services
              </span>
            </a>
          </div>

          {/* Centered Menu */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-12">
            <NavItem 
              label="Why K&M" 
              href="#about" 
              subItems={[
                { label: "Our Story", href: "#" },
                { label: "Meet the Team", href: "#" },
                { label: "Testimonials", href: "#" },
              ]}
            />
            <NavItem 
              label="Our Services" 
              href="#services"
              subItems={[
                { label: "Real Estate Brokerage", href: "#" },
                { label: "Property Management", href: "#" },
                { label: "Structural Construction", href: "#" },
                { label: "Business Advisory", href: "#" },
              ]}
            />
            <NavItem 
              label="House & Land" 
              href="#real-estate"
              subItems={[
                { label: "Featured Properties", href: "#" },
                { label: "New Developments", href: "#" },
              ]}
            />
            <NavItem 
              label="Resources" 
              href="#"
              subItems={[
                { label: "News & Articles", href: "#" },
                { label: "Buyer's Guide", href: "#" },
                { label: "FAQs", href: "#" },
              ]}
            />
          </div>

          {/* Right Bar */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Phone */}
            <a href="tel:0753191500" className="hidden lg:flex items-center text-brand-950 hover:text-blue-700 p-2 transition-colors" aria-label="Contact Information">
              <div className="p-2">
                <svg viewBox="0 0 512 512" className="w-[20px] h-[20px] fill-current scale-x-[-1]">
                  <path d="M493.397 24.615l-104-23.997c-11.314-2.611-22.879 3.252-27.456 13.931l-48 111.997a24 24 0 0 0 6.862 28.029l60.617 49.596c-35.973 76.675-98.938 140.508-177.249 177.248l-49.596-60.616a24 24 0 0 0-28.029-6.862l-111.997 48C3.873 366.516-1.994 378.08.618 389.397l23.997 104C27.109 504.204 36.748 512 48 512c256.087 0 464-207.532 464-464 0-11.176-7.714-20.873-18.603-23.385z"></path>
                </svg>
              </div>
            </a>

            {/* Separator */}
            <div className="hidden lg:block w-px h-5 bg-slate-200"></div>

            {/* Search */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-2 hover:bg-slate-50 rounded-full transition-colors text-brand-950 hover:text-blue-700 group -ml-2"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-brand-950 group-hover:text-blue-700 transition-colors" />
            </button>

            {/* CTA */}
            <a 
              href="#contact" 
              className="hidden sm:inline-flex bg-brand-950 text-white text-[12px] font-bold uppercase tracking-[0.15em] px-8 py-3.5 hover:bg-blue-700 transition-colors"
            >
              Contact
            </a>

            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-brand-950 hover:text-blue-700 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Search Overlay Dropdown */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-0 left-0 w-full bg-white shadow-2xl border-b border-slate-100 z-[70] overflow-hidden"
            >
              <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-10 text-center relative flex flex-col justify-center min-h-[140px]">
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 p-3 hover:bg-slate-100 rounded-full transition-colors text-brand-950 z-10"
                  aria-label="Close search"
                >
                  <X className="w-6 h-6" />
                </button>
                <form onSubmit={e => e.preventDefault()} className="relative max-w-4xl mx-auto flex items-center w-full px-12 md:px-20">
                   <input 
                     type="text" 
                     name="term"
                     autoFocus
                     placeholder="Search designs, guides, or resources..." 
                     className="w-full text-xl md:text-3xl font-display italic font-light bg-transparent border-b border-slate-300 pb-3 focus:outline-none focus:border-blue-700 transition-colors pr-10 text-brand-950 placeholder:text-slate-300"
                   />
                   <button type="submit" className="absolute right-12 md:right-20 bottom-3 md:bottom-4 p-2 text-slate-400 hover:text-blue-700 transition-colors">
                      <Search className="w-5 h-5 md:w-7 md:h-7" />
                   </button>
                </form>
                <div className="mt-5 flex flex-wrap justify-center gap-4 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    <span className="text-slate-300">Popular:</span>
                    <a href="#" className="hover:text-blue-700 transition-colors">Display Homes</a>
                    <span className="text-slate-200">|</span>
                    <a href="#" className="hover:text-blue-700 transition-colors">First Home Buyers</a>
                    <span className="text-slate-200">|</span>
                    <a href="#" className="hover:text-blue-700 transition-colors">House & Land</a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] lg:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[320px] bg-white z-[110] lg:hidden shadow-2xl flex flex-col pt-24 px-8"
            >
              <button 
                onClick={() => setIsMenuOpen(false)} 
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 text-brand-950"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <MobileNavItem 
                  label="Why K&M" 
                  href="#about" 
                  subItems={[
                    { label: "Our Story", href: "#" },
                    { label: "Meet the Team", href: "#" },
                    { label: "Testimonials", href: "#" },
                  ]}
                />
                <MobileNavItem 
                  label="Our Services" 
                  href="#services"
                  subItems={[
                    { label: "Real Estate Brokerage", href: "#" },
                    { label: "Property Management", href: "#" },
                    { label: "Structural Construction", href: "#" },
                    { label: "Business Advisory", href: "#" },
                  ]}
                />
                <MobileNavItem 
                  label="House & Land" 
                  href="#real-estate"
                  subItems={[
                    { label: "Featured Properties", href: "#" },
                    { label: "New Developments", href: "#" },
                  ]}
                />
                <MobileNavItem 
                  label="Resources" 
                  href="#"
                  subItems={[
                    { label: "News & Articles", href: "#" },
                    { label: "Buyer's Guide", href: "#" },
                    { label: "FAQs", href: "#" },
                  ]}
                />
                
                <div className="mt-8 pt-8 border-t border-slate-100">
                  <a href="tel:0753191500" className="flex items-center gap-4 text-brand-950 font-medium mb-6">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-blue-700">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span>0753 191 500</span>
                  </a>
                  <a href="#contact" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center w-full py-4 bg-brand-950 text-white font-bold uppercase tracking-widest text-xs hover:bg-blue-700 transition-colors">
                    Get in Touch
                  </a>
                </div>

                <div className="mt-8 flex gap-4">
                  <a href="#" className="p-3 bg-slate-50 rounded-full text-slate-400 hover:text-blue-700 transition-colors"><Instagram className="w-5 h-5" /></a>
                  <a href="#" className="p-3 bg-slate-50 rounded-full text-slate-400 hover:text-blue-700 transition-colors"><Facebook className="w-5 h-5" /></a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen overflow-hidden">
          <div className="absolute inset-0 bg-brand-950">
             <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1600585154340-be6199f7d209?q=80&w=2070&auto=format&fit=crop"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-at-dusk-11345-large.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          
          <div className="relative h-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col justify-end pb-24 md:pb-32">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[88px] font-display text-white leading-[1.15] md:leading-[1.1] mb-8 md:mb-12 drop-shadow-lg font-medium tracking-tight">
                Building Homes <br className="hidden md:block" /> Since 1993
              </h1>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#designs" className="bg-transparent border-2 border-white text-white px-8 py-4 sm:px-[40px] sm:py-[18px] font-bold text-xs sm:text-[13px] uppercase tracking-widest hover:bg-white hover:text-brand-950 transition-colors inline-flex justify-center items-center shadow-lg w-full sm:w-auto">
                  Explore House Designs
                </a>
                <a href="#display-homes" className="bg-transparent border-2 border-white text-white px-8 py-4 sm:px-[40px] sm:py-[18px] font-bold text-xs sm:text-[13px] uppercase tracking-widest hover:bg-white hover:text-brand-950 transition-colors inline-flex justify-center items-center shadow-lg w-full sm:w-auto">
                  Find Display Homes
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-[#f8f8f8] border-b border-slate-200">
          <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-0 text-center relative">
              {/* Vertical dividers for desktop */}
              <div className="hidden md:block absolute top-1/2 left-1/4 w-px h-16 bg-slate-300/50 -translate-y-1/2"></div>
              <div className="hidden md:block absolute top-1/2 left-1/2 w-px h-16 bg-slate-300/50 -translate-y-1/2"></div>
              <div className="hidden md:block absolute top-1/2 left-[75%] w-px h-16 bg-slate-300/50 -translate-y-1/2"></div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, margin: "-100px" }} 
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-center p-4 group cursor-default"
              >
                <div className="text-5xl md:text-[70px] font-display font-medium text-brand-950 mb-4 flex items-baseline tracking-tighter group-hover:scale-105 transition-transform duration-500 ease-out">
                  14<span className="text-3xl font-bold text-blue-700 ml-1">+</span>
                </div>
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-blue-700 transition-colors duration-500">Years of Excellence</span>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, margin: "-100px" }} 
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }} 
                className="flex flex-col items-center justify-center p-4 group cursor-default"
              >
                <div className="text-5xl md:text-[70px] font-display font-medium text-brand-950 mb-4 flex items-baseline tracking-tighter group-hover:scale-105 transition-transform duration-500 ease-out">
                  250<span className="text-3xl font-bold text-blue-700 ml-1">+</span>
                </div>
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-blue-700 transition-colors duration-500">Projects Delivered</span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, margin: "-100px" }} 
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }} 
                className="flex flex-col items-center justify-center p-4 group cursor-default"
              >
                <div className="text-5xl md:text-[70px] font-display font-medium text-brand-950 mb-4 flex items-baseline tracking-tighter group-hover:scale-105 transition-transform duration-500 ease-out">
                  400<span className="text-3xl font-bold text-blue-700 ml-1">+</span>
                </div>
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-blue-700 transition-colors duration-500">Properties Managed</span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, margin: "-100px" }} 
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }} 
                className="flex flex-col items-center justify-center p-4 group cursor-default"
              >
                <div className="text-5xl md:text-[70px] font-display font-medium text-brand-950 mb-4 flex items-baseline tracking-tighter group-hover:scale-105 transition-transform duration-500 ease-out">
                  50<span className="text-3xl font-bold text-blue-700 ml-1">+</span>
                </div>
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-blue-700 transition-colors duration-500">Expert Professionals</span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Guide Section */}
        <section id="about" className="py-16 md:py-24 px-6 bg-white relative border-b border-slate-200">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h3 className="text-3xl md:text-5xl font-display font-medium text-brand-950 tracking-tight mb-4 leading-tight">
                How can we assist your journey today?
              </h3>
              <p className="text-slate-500 text-[16px] md:text-[18px] max-w-2xl mx-auto leading-relaxed">
                Let us guide you through our comprehensive suite of real estate, construction, and business advisory services. Select your current goal to get started.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12"
            >
              {[
                { text: "Planning a Construction", href: "#" },
                { text: "Looking to Buy Property", href: "#" },
                { text: "Real Estate Investment", href: "#" },
                { text: "Property Management", href: "#" },
                { text: "Business Advisory", href: "#" },
                { text: "Architecture & Design", href: "#" }
              ].map((item, idx) => (
                <a 
                  key={idx}
                  href={item.href}
                  className="px-6 py-3 md:px-8 md:py-4 bg-transparent border border-slate-300 text-brand-950 font-medium text-[14px] hover:border-brand-950 hover:bg-brand-950 hover:text-white transition-all duration-300"
                >
                  {item.text}
                </a>
              ))}
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-3 text-[11px] md:text-[13px] font-bold uppercase tracking-[0.15em] text-slate-500 hover:text-brand-950 transition-colors group"
            >
              <div className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center group-hover:border-brand-950 transition-colors">
                 <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
              Explore all our services
            </motion.button>
          </div>
        </section>

        {/* Why K&M Section */}
        <section id="services" className="bg-white py-12 lg:py-24 px-6">
          <div className="max-w-[1100px] mx-auto border-b border-slate-200 pb-20">
            <div className="bg-[#f4f4f4] flex flex-col md:flex-row w-full overflow-hidden shadow-sm">
              {/* Image Side */}
              <div className="w-full lg:w-1/2 h-[350px] lg:h-[540px] relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-300">
                <motion.div
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img 
                    src="https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/1.%20Marketing/6.%20Image%20Gallery/210100-50-Web.jpg" 
                    alt="Directors of K&M" 
                    className="w-full h-full object-cover object-bottom"
                  />
                </motion.div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 flex items-center p-10 md:p-14 lg:p-20 relative z-10">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full"
                >
                  <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display font-medium text-brand-950 mb-6 tracking-tight leading-[1.1]">
                    Why K&M
                  </h2>
                  <div className="space-y-4 text-[15px] lg:text-[16px] text-slate-600 font-sans leading-[1.7] mb-8 font-normal">
                    <p>
                      As trusted regional builders, K&M is known for delivering exceptional projects with genuine care and transparency. We combine community values with industry-leading experience to create a building journey that’s seamless, stress-free, and tailored to you.
                    </p>
                    <p>
                      From fixed-price contracts to personalised service, our hands-on team is with you from concept to completion - whether you’re planning a development, upgrading your property, or starting fresh with a complete rebuild.
                    </p>
                  </div>
                  <a href="#why-km" className="inline-block px-8 py-4 border border-brand-950 text-brand-950 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-brand-950 hover:text-white transition-colors">
                    Learn More
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Display Homes Section */}
        <section id="real-estate" className="bg-white py-16 lg:py-24 px-6 md:px-12 relative border-b border-slate-200">
          <div className="max-w-[1100px] mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
               <div className="max-w-2xl">
                 <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-6 flex items-center gap-4">
                   <div className="w-8 h-[1px] bg-slate-300"></div> Our Portfolio
                 </h2>
                 <h3 className="text-3xl md:text-4xl lg:text-[42px] font-display font-medium text-brand-950 leading-[1.1] tracking-tight">
                   Featured Properties
                 </h3>
               </div>
               <p className="text-slate-600 text-[15px] lg:text-[16px] max-w-sm leading-[1.7] mb-2 font-sans font-normal">
                 Experience K&M quality firsthand. Visit our award-winning display homes in the region's most popular display villages.
               </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {[
                {
                  title: "LONG BEACH",
                  location: "Kinma Valley | Morayfield 4506",
                  img: "https://23566835.fs1.hubspotusercontent-ap1.net/hub/23566835/hubfs/1.%20Marketing/6.%20Image%20Gallery/3.%20Display%20Homes/82%20DIS-KV2%20(Kinma%20Valley)%20-%20Long%20Beach%202025%20(Double)/Low%20Res/Professional%20Photos/DSC06346.jpg"
                },
                {
                  title: "MIAMI",
                  location: "Kinma Valley | Morayfield 4506",
                  img: "https://23566835.fs1.hubspotusercontent-ap1.net/hub/23566835/hubfs/1.%20Marketing/6.%20Image%20Gallery/3.%20Display%20Homes/81%20DIS-KV1%20(Kinma%20Valley)%20-%20Miami%202025%20(Single)/Professional%20Photos/DSC06349.jpg"
                },
                {
                  title: "HYDE",
                  location: "Aura | Bells Creek 4551",
                  img: "https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/1.%20Marketing/6.%20Image%20Gallery/3.%20Display%20Homes/2022_DIS-ADH6_Hyde%20October%20Aura/DSC05650.jpg"
                },
                {
                  title: "CLEARWATER",
                  location: "Aura | Baringa 4551",
                  img: "https://23566835.fs1.hubspotusercontent-ap1.net/hub/23566835/hubfs/1.%20Marketing/5.%20Website%2c%20Assets%2c%20Tools%2c%20Brand/Website%20Imagery/Our%20Homes/Facades_Website%201030x700/Clearwater%20-%20Palm%20Valley.png"
                }
              ].map((home, idx) => (
                <div key={idx} className="group relative flex flex-col bg-white border border-slate-200 hover:border-brand-950 transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 border-b border-slate-200">
                    <img 
                      src={home.img} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      alt={home.title}
                    />
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                     <span className="text-slate-500 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 block">
                       {home.location}
                     </span>
                     <div className="flex justify-between items-end mt-auto">
                       <h4 className="text-2xl lg:text-[28px] font-display font-medium text-brand-950">
                         {home.title}
                       </h4>
                       <div className="w-10 h-10 border border-slate-200 flex items-center justify-center group-hover:bg-blue-700 group-hover:border-blue-700 group-hover:text-white transition-all duration-300">
                         <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300" />
                       </div>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* New CTA Section */}
        <section className="relative w-full py-24 bg-brand-950 text-white overflow-hidden">
           <img 
             src="https://ausmarhomes.com.au/hs-fs/hubfs/1.%20Marketing/6.%20Image%20Gallery/2.%20Custom%20Homes/2023_D-NLH_12%20Kensington%20Lane,%20Tanawha/DSC00222-Enhanced-NR.jpg"
             className="absolute inset-0 w-full h-full object-cover opacity-30"
             alt="Background"
           />
           <div className="absolute inset-0 bg-gradient-to-r from-brand-950/90 to-blue-900/40"></div>
           
           <div className="relative z-10 max-w-[1100px] mx-auto px-6 text-center lg:text-left lg:flex items-center justify-between gap-12">
              <div className="mb-10 lg:mb-0">
                 <h2 className="text-3xl md:text-4xl lg:text-[46px] font-display font-medium tracking-tight mb-4 text-white">BEGIN YOUR JOURNEY</h2>
                 <p className="text-[15px] lg:text-[16px] text-white/80 leading-relaxed opacity-90 max-w-lg">Have questions? We're here to help. Get in touch with our friendly team.</p>
              </div>
              <a href="https://ausmarhomes.com.au/contact" className="inline-block px-10 py-5 bg-white text-brand-950 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-colors duration-300">GET IN TOUCH</a>
           </div>
        </section>

        {/* Our Story & Community Section */}
        <section className="bg-white py-16 lg:py-24 px-6 border-b border-slate-200">
          <div className="max-w-[1100px] mx-auto flex flex-col border-t border-l border-slate-200">
            
            {/* About Us Block */}
            <div className="bg-white flex flex-col lg:flex-row w-full relative">
              {/* Content Side */}
              <div className="w-full lg:w-1/2 flex items-center p-10 md:p-14 lg:p-20 relative z-10 order-2 lg:order-1 border-r border-b border-slate-200 group hover:border-black transition-colors duration-500">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full"
                >
                  <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-6 flex items-center gap-4">
                    <div className="w-8 h-[1px] bg-slate-300"></div> Our Story
                  </h2>
                  <h3 className="text-3xl md:text-4xl lg:text-[42px] font-display font-medium text-black mb-6 tracking-tight leading-[1.1]">
                    About Us
                  </h3>
                  <div className="space-y-4 text-[15px] lg:text-[16px] text-slate-600 font-sans leading-[1.7] mb-10 font-normal">
                    <p>
                      With a legacy of quality and expertise, K&M has been building dream homes for more than three decades. Recognised by industry leaders and most importantly, by the families we build for - we’re committed to exceeding expectations every step of the way.
                    </p>
                  </div>
                  <a href="#about-us" className="inline-flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-black hover:text-slate-500 transition-colors group/link">
                    Learn More
                    <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </motion.div>
              </div>

              {/* Image Side */}
              <div className="w-full lg:w-1/2 min-h-[400px] relative overflow-hidden border-r border-b border-slate-200 order-1 lg:order-2 group">
                <motion.div
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="absolute inset-0 w-full h-full"
                >
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                  <img 
                    src="https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/1.%20Marketing/2.%20Events/Open%20Day%202023/AUSMAR%20Sunshine%20Coast%202023%20Open%20Day%20(21).jpg" 
                    alt="About K&M" 
                    className="w-full h-full object-cover object-bottom transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                </motion.div>
              </div>
            </div>

            {/* Community Block */}
            <div className="bg-white flex flex-col lg:flex-row w-full relative">
              {/* Image Side */}
              <div className="w-full lg:w-1/2 min-h-[400px] relative overflow-hidden border-r border-b border-slate-200 order-1 group">
                <motion.div
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="absolute inset-0 w-full h-full"
                >
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                  <img 
                    src="https://23566835.fs1.hubspotusercontent-na1.net/hub/23566835/hubfs/Ausmar%202024/Images/Wishlist%20Centre-Tony%20&%20Lisa_Low.webp" 
                    alt="K&M Community" 
                    className="w-full h-full object-cover object-bottom transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                  />
                </motion.div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 flex items-center p-10 md:p-14 lg:p-20 relative z-10 order-2 border-r border-b border-slate-200 group hover:border-black transition-colors duration-500">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full"
                >
                  <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-6 flex items-center gap-4">
                    <div className="w-8 h-[1px] bg-slate-300"></div> Our Impact
                  </h2>
                  <h3 className="text-3xl md:text-4xl lg:text-[42px] font-display font-medium text-black mb-6 tracking-tight leading-[1.1]">
                    Community
                  </h3>
                  <div className="space-y-4 text-[15px] lg:text-[16px] text-slate-600 font-sans leading-[1.7] mb-10 font-normal">
                    <p>
                      Building homes is just the beginning. We’re committed to making a lasting difference in our community, raising significant funds for vital healthcare services across the region.
                    </p>
                  </div>
                  <a href="#community" className="inline-flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-black hover:text-slate-500 transition-colors group/link">
                    Learn More
                    <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </motion.div>
              </div>
            </div>

          </div>
        </section>

        {/* Home Tours Section */}
        <section className="bg-[#f4f4f4] py-12 lg:py-16 px-6 border-b border-slate-200">
          <div className="max-w-[1100px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-4 flex items-center justify-center gap-4">
                <div className="w-8 h-[1px] bg-slate-300"></div> Video Tours <div className="w-8 h-[1px] bg-slate-300"></div>
              </h2>
              <h3 className="text-3xl md:text-4xl lg:text-[46px] font-display text-black mb-4 leading-[1.1] tracking-tight">
                Home <span className="italic font-light text-slate-400">Tours</span>
              </h3>
              <p className="text-slate-600 text-[14px] lg:text-[15px] leading-[1.7] font-normal">
                For over 30 years, K&M has been creating homes that families love. We’ve helped thousands turn their dream of home ownership into reality. Take a look inside some of our most stunning builds and get inspired to start your own building journey.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tours.slice(0, showAllTours ? tours.length : 3).map((tour, i) => (
                <div 
                  key={i} 
                  className="group relative bg-white border border-slate-200 hover:border-black transition-all duration-300 flex flex-col cursor-pointer" 
                  onClick={() => setActiveVideo(i)}
                >
                  <div className="relative aspect-video overflow-hidden border-b border-slate-200">
                    <img src={tour.img} alt={tour.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div 
                      className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center cursor-pointer"
                    >
                      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg">
                        <svg className="w-6 h-6 text-black translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col items-center justify-center text-center">
                    <h4 className="text-[22px] font-display font-medium text-black mb-3">{tour.title}</h4>
                    <pre className="text-slate-500 font-sans text-[14px] leading-[1.6] font-normal whitespace-pre-wrap">{tour.desc}</pre>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 flex justify-center">
               <button 
                 onClick={() => setShowAllTours(!showAllTours)}
                 className="inline-flex px-10 py-5 bg-transparent border border-black text-black text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors duration-300"
               >
                 {showAllTours ? "Show Less" : "Show More"}
               </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#020617] text-white/50 pt-24 pb-12 border-t border-white/5">
           <div className="max-w-[1400px] mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                 <div className="space-y-6">
                    <div className="flex flex-col">
                      <span className="font-display text-4xl font-black tracking-tighter leading-none italic text-white mb-2">K&M</span>
                      <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-60">Consultancy Services</span>
                    </div>
                    <p className="text-sm leading-relaxed text-white/70">
                       Kampala's premier destination for real estate excellence, structural planning, and dedicated advisory.
                    </p>
                    <div className="flex gap-4">
                      <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-blue-700 transition-colors cursor-pointer"><Instagram className="w-5 h-5" /></a>
                      <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-blue-700 transition-colors cursor-pointer"><Facebook className="w-5 h-5" /></a>
                    </div>
                 </div>

                 <div>
                    <h5 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-8 pb-4 border-b border-white/10">Navigation</h5>
                    <ul className="space-y-4 text-sm">
                       <li><a href="#about" className="hover:text-blue-500 transition-colors">Our Story</a></li>
                       <li><a href="#services" className="hover:text-blue-500 transition-colors">Our Services</a></li>
                       <li><a href="#designs" className="hover:text-blue-500 transition-colors">House Designs</a></li>
                       <li><a href="#contact" className="hover:text-blue-500 transition-colors">Get In Touch</a></li>
                    </ul>
                 </div>

                 <div>
                    <h5 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-8 pb-4 border-b border-white/10">Contact</h5>
                    <ul className="space-y-6 text-sm">
                       <li className="flex items-start gap-4">
                         <MapPin className="w-5 h-5 text-blue-500 mt-1" />
                         <span>P.O. Box 6526, Kampala, Uganda <br /> Muyenga, Kironde Road</span>
                       </li>
                       <li className="flex items-center gap-4">
                         <Phone className="w-5 h-5 text-blue-500" />
                         <span>0774-220698</span>
                       </li>
                    </ul>
                 </div>

                 <div>
                    <h5 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-8 pb-4 border-b border-white/10">Newsletter</h5>
                    <p className="text-xs mb-6 opacity-70">Stay updated with our latest projects and property insights.</p>
                    <div className="flex">
                       <input type="email" placeholder="Your email address" className="bg-white/5 border border-white/10 px-4 py-3 text-sm w-full focus:outline-none focus:border-blue-500" />
                       <button className="bg-blue-700 text-white px-4 py-3 text-sm font-bold uppercase hover:bg-blue-800">Join</button>
                    </div>
                 </div>
              </div>

              <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold opacity-60">
                 <p>© 2026 KIGO & MUBIRU CONSULTANCY. ALL RIGHTS RESERVED.</p>
                 <div className="flex gap-8">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                 </div>
              </div>
           </div>
        </footer>

        {/* Video Player Modal */}
        {activeVideo !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-sm transition-opacity">
            <div className="relative w-full max-w-4xl">
              <div className="absolute -top-14 right-0 z-[60]">
                <button 
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  onClick={() => setActiveVideo(null)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-video bg-black rounded-lg shadow-2xl overflow-hidden border border-white/10">
                <iframe 
                  className="w-full h-full" 
                  src={`${tours[activeVideo].videoUrl}?autoplay=1&rel=0&modestbranding=1`} 
                  title={`Player for ${tours[activeVideo].title}`}
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen 
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Built by YourWeb Badge */}
      <a 
        href="#" 
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[100] bg-[#020617] text-white px-4 py-2 md:px-5 md:py-3 hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center border border-white/10 shadow-2xl"
      >
        <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Built by YourWeb</span>
      </a>
    </div>
  );
}
