import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import heroImage from '@assets/generated_images/luxury_scandinavian_living_room.png';

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return { ref, isInView };
}

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'Shop', 'Collections', 'About', 'Contact'];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-warm-white/95 backdrop-blur-md shadow-sm py-4'
          : 'bg-transparent py-6'
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="font-display text-2xl font-semibold tracking-wide text-charcoal" data-testid="logo">
          Ēthera
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav-link-underline text-sm uppercase tracking-widest text-charcoal/80 hover:text-charcoal transition-colors"
              data-testid={`nav-${link.toLowerCase()}`}
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button className="text-charcoal hover:text-wood transition-colors" data-testid="search-btn">
            <i className="fas fa-search text-lg"></i>
          </button>
          <button className="text-charcoal hover:text-wood transition-colors relative" data-testid="cart-btn">
            <i className="fas fa-shopping-bag text-lg"></i>
            <span className="absolute -top-2 -right-2 w-4 h-4 bg-wood text-warm-white text-[10px] rounded-full flex items-center justify-center">
              2
            </span>
          </button>
        </div>

        <button
          className="md:hidden text-charcoal"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="mobile-menu-btn"
        >
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-warm-white/98 backdrop-blur-lg"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-lg font-medium text-charcoal"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden grain" data-testid="hero-section">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury living room"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-warm-white/90 via-warm-white/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-taupe mb-6 animate-fade-in">
            New Collection 2026
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-medium leading-[1.1] text-charcoal mb-6">
            Crafted for
            <br />
            <span className="italic">Modern Living</span>
          </h1>
          <p className="text-lg text-charcoal/70 mb-10 max-w-md leading-relaxed">
            Discover timeless elegance with our curated collection of premium furniture, 
            designed to transform your space into a sanctuary of comfort and style.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#shop"
              className="btn-glow inline-flex items-center gap-3 bg-charcoal text-warm-white px-8 py-4 text-sm uppercase tracking-widest hover:bg-wood transition-colors duration-300"
              data-testid="cta-explore"
            >
              Explore Collection
              <i className="fas fa-arrow-right text-xs"></i>
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-3 border border-charcoal/30 text-charcoal px-8 py-4 text-sm uppercase tracking-widest hover:bg-charcoal hover:text-warm-white transition-all duration-300"
              data-testid="cta-story"
            >
              Our Story
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <a href="#shop" className="flex flex-col items-center gap-2 text-charcoal/50 hover:text-charcoal transition-colors">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <i className="fas fa-chevron-down text-sm"></i>
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}

const products = [
  {
    id: 1,
    name: 'Oslo Lounge Chair',
    category: 'Seating',
    price: '$1,290',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=800&fit=crop',
  },
  {
    id: 2,
    name: 'Nordic Coffee Table',
    category: 'Tables',
    price: '$890',
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=600&h=800&fit=crop',
  },
  {
    id: 3,
    name: 'Aria Pendant Light',
    category: 'Lighting',
    price: '$450',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=800&fit=crop',
  },
  {
    id: 4,
    name: 'Elm Sideboard',
    category: 'Storage',
    price: '$2,150',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=800&fit=crop',
  },
];

function FeaturedProducts() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="shop" className="py-32 bg-cream" data-testid="featured-section">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-taupe mb-4 block">
            Featured
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-charcoal">
            Curated Essentials
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
              data-testid={`product-card-${product.id}`}
            >
              <div className="relative overflow-hidden bg-beige mb-5 aspect-[3/4]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover img-zoom"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500"></div>
                <button
                  className="absolute bottom-4 left-4 right-4 bg-warm-white text-charcoal py-3 text-sm uppercase tracking-widest opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-charcoal hover:text-warm-white"
                  data-testid={`add-cart-${product.id}`}
                >
                  Add to Cart
                </button>
              </div>
              <span className="text-xs uppercase tracking-widest text-taupe">
                {product.category}
              </span>
              <h3 className="font-display text-xl font-medium text-charcoal mt-1 mb-2">
                {product.name}
              </h3>
              <span className="text-charcoal/70">{product.price}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 text-charcoal text-sm uppercase tracking-widest border-b border-charcoal pb-1 hover:text-wood hover:border-wood transition-colors"
            data-testid="view-all-products"
          >
            View All Products
            <i className="fas fa-arrow-right text-xs"></i>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

const collections = [
  {
    id: 1,
    name: 'Living Room',
    description: 'Comfort meets elegance',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    name: 'Bedroom',
    description: 'Restful sanctuary',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    name: 'Dining',
    description: 'Gather in style',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&h=600&fit=crop',
  },
];

function Collections() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="collections" className="py-32 bg-warm-white grain" data-testid="collections-section">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-taupe mb-4 block">
              Collections
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-charcoal">
              Shop by Room
            </h2>
          </div>
          <p className="text-charcoal/60 max-w-md mt-4 md:mt-0">
            Explore our thoughtfully curated collections, designed to bring harmony and sophistication to every corner of your home.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <motion.a
              key={collection.id}
              href="#"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative overflow-hidden aspect-[4/3]"
              data-testid={`collection-${collection.id}`}
            >
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover img-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="text-warm-white/70 text-sm uppercase tracking-widest block mb-2">
                  {collection.description}
                </span>
                <h3 className="font-display text-3xl text-warm-white font-medium flex items-center gap-3">
                  {collection.name}
                  <i className="fas fa-arrow-right text-base opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"></i>
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: 'fa-leaf',
    title: 'Sustainable Materials',
    description: 'Ethically sourced wood and eco-friendly fabrics in every piece.',
  },
  {
    icon: 'fa-hand-sparkles',
    title: 'Artisan Crafted',
    description: 'Handcrafted by skilled artisans with generations of expertise.',
  },
  {
    icon: 'fa-truck',
    title: 'White Glove Delivery',
    description: 'Premium delivery and setup service included with every order.',
  },
  {
    icon: 'fa-shield-alt',
    title: 'Lifetime Warranty',
    description: 'Our commitment to quality, backed by a comprehensive warranty.',
  },
];

function WhyChooseUs() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="py-32 bg-charcoal text-warm-white" data-testid="why-section">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-warm-white/50 mb-4 block">
            Why Ēthera
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-medium">
            The Ēthera Difference
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center"
              data-testid={`feature-${index}`}
            >
              <div className="w-16 h-16 mx-auto mb-6 border border-warm-white/20 rounded-full flex items-center justify-center">
                <i className={`fas ${feature.icon} text-xl text-warm-white/80`}></i>
              </div>
              <h3 className="font-display text-xl font-medium mb-3">{feature.title}</h3>
              <p className="text-warm-white/60 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    id: 1,
    text: "The quality exceeded my expectations. Every piece feels like a work of art that will last for generations.",
    author: "Sarah Mitchell",
    role: "Interior Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    text: "Ēthera transformed our home. The attention to detail and craftsmanship is truly remarkable.",
    author: "James Chen",
    role: "Architect",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    text: "From the first consultation to delivery, the experience was seamless. True luxury at every step.",
    author: "Emma Thompson",
    role: "Homeowner",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, isInView } = useScrollAnimation();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-beige" data-testid="testimonials-section">
      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-taupe mb-4 block">
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-charcoal">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <blockquote className="font-display text-2xl md:text-3xl font-medium text-charcoal leading-relaxed mb-10 italic">
                "{testimonials[activeIndex].text}"
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[activeIndex].avatar}
                  alt={testimonials[activeIndex].author}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-medium text-charcoal">
                    {testimonials[activeIndex].author}
                  </div>
                  <div className="text-sm text-taupe">
                    {testimonials[activeIndex].role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'w-8 bg-charcoal'
                  : 'bg-charcoal/30 hover:bg-charcoal/50'
              }`}
              data-testid={`testimonial-dot-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { ref, isInView } = useScrollAnimation();
  const [focusedField, setFocusedField] = useState<string | null>(null);

  return (
    <section id="contact" className="py-32 bg-warm-white" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-taupe mb-4 block">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-charcoal mb-6">
              Let's Create Your
              <br />
              <span className="italic">Dream Space</span>
            </h2>
            <p className="text-charcoal/60 mb-10 max-w-md leading-relaxed">
              Whether you're looking for a statement piece or a complete home transformation, 
              our design consultants are here to help bring your vision to life.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-beige rounded-full flex items-center justify-center">
                  <i className="fas fa-phone text-wood"></i>
                </div>
                <div>
                  <div className="text-sm text-taupe">Call Us</div>
                  <div className="text-charcoal font-medium">+1 (555) 123-4567</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-beige rounded-full flex items-center justify-center">
                  <i className="fas fa-envelope text-wood"></i>
                </div>
                <div>
                  <div className="text-sm text-taupe">Email Us</div>
                  <div className="text-charcoal font-medium">hello@ethera.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-beige rounded-full flex items-center justify-center">
                  <i className="fas fa-map-marker-alt text-wood"></i>
                </div>
                <div>
                  <div className="text-sm text-taupe">Visit Our Showroom</div>
                  <div className="text-charcoal font-medium">123 Design Avenue, NYC</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="space-y-6" data-testid="contact-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative">
                  <input
                    type="text"
                    id="firstName"
                    className={`w-full bg-beige/50 border-0 border-b-2 ${
                      focusedField === 'firstName' ? 'border-wood' : 'border-transparent'
                    } px-4 py-4 text-charcoal placeholder:text-transparent transition-all duration-300`}
                    placeholder="First Name"
                    onFocus={() => setFocusedField('firstName')}
                    onBlur={() => setFocusedField(null)}
                    data-testid="input-firstname"
                  />
                  <label
                    htmlFor="firstName"
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focusedField === 'firstName'
                        ? 'top-1 text-xs text-wood'
                        : 'top-4 text-charcoal/50'
                    }`}
                  >
                    First Name
                  </label>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    id="lastName"
                    className={`w-full bg-beige/50 border-0 border-b-2 ${
                      focusedField === 'lastName' ? 'border-wood' : 'border-transparent'
                    } px-4 py-4 text-charcoal placeholder:text-transparent transition-all duration-300`}
                    placeholder="Last Name"
                    onFocus={() => setFocusedField('lastName')}
                    onBlur={() => setFocusedField(null)}
                    data-testid="input-lastname"
                  />
                  <label
                    htmlFor="lastName"
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focusedField === 'lastName'
                        ? 'top-1 text-xs text-wood'
                        : 'top-4 text-charcoal/50'
                    }`}
                  >
                    Last Name
                  </label>
                </div>
              </div>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  className={`w-full bg-beige/50 border-0 border-b-2 ${
                    focusedField === 'email' ? 'border-wood' : 'border-transparent'
                  } px-4 py-4 text-charcoal placeholder:text-transparent transition-all duration-300`}
                  placeholder="Email"
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  data-testid="input-email"
                />
                <label
                  htmlFor="email"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === 'email'
                      ? 'top-1 text-xs text-wood'
                      : 'top-4 text-charcoal/50'
                  }`}
                >
                  Email Address
                </label>
              </div>
              <div className="relative">
                <textarea
                  id="message"
                  rows={4}
                  className={`w-full bg-beige/50 border-0 border-b-2 ${
                    focusedField === 'message' ? 'border-wood' : 'border-transparent'
                  } px-4 py-4 text-charcoal placeholder:text-transparent transition-all duration-300 resize-none`}
                  placeholder="Message"
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  data-testid="input-message"
                ></textarea>
                <label
                  htmlFor="message"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === 'message'
                      ? 'top-1 text-xs text-wood'
                      : 'top-4 text-charcoal/50'
                  }`}
                >
                  Your Message
                </label>
              </div>
              <button
                type="submit"
                className="btn-glow w-full bg-charcoal text-warm-white py-4 text-sm uppercase tracking-widest hover:bg-wood transition-colors duration-300"
                data-testid="submit-contact"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal text-warm-white py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl font-semibold mb-4">Ēthera</h3>
            <p className="text-warm-white/60 max-w-sm leading-relaxed mb-6">
              Crafting timeless furniture pieces that transform houses into homes. 
              Quality, sustainability, and design excellence since 2010.
            </p>
            <div className="flex gap-4">
              {['instagram', 'pinterest', 'facebook', 'twitter'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 border border-warm-white/20 rounded-full flex items-center justify-center text-warm-white/60 hover:bg-warm-white hover:text-charcoal transition-all duration-300"
                  data-testid={`social-${social}`}
                >
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {['Shop All', 'Collections', 'About Us', 'Contact', 'FAQ'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-warm-white/60 hover:text-warm-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-warm-white/60 text-sm mb-4">
              Subscribe for exclusive offers and design inspiration.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-warm-white/10 border-0 px-4 py-3 text-warm-white placeholder:text-warm-white/40 focus:outline-none focus:ring-1 focus:ring-warm-white/30"
                data-testid="newsletter-input"
              />
              <button
                className="bg-warm-white text-charcoal px-6 py-3 hover:bg-beige transition-colors"
                data-testid="newsletter-submit"
              >
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-warm-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-warm-white/40 text-sm">
            © 2026 Ēthera Living. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-warm-white/40">
            <a href="#" className="hover:text-warm-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-warm-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-warm-white transition-colors">Shipping Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <Collections />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}