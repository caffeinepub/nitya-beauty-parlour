import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  ChevronRight,
  Clock,
  Facebook,
  Gem,
  Heart,
  Home,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Scissors,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Toaster, toast } from "sonner";
import { ServiceType, useBookAppointment } from "./hooks/useQueries";

const FLORAL_ANGLES = [0, 60, 120, 180, 240, 300];
const DOT_POSITIONS: [number, number][] = [
  [20, 20],
  [180, 20],
  [20, 180],
  [180, 180],
];

function FloralWatermark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      role="presentation"
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="100" cy="100" r="6" fill="currentColor" opacity="0.4" />
      {FLORAL_ANGLES.map((deg) => (
        <g key={`petal-${deg}`} transform={`rotate(${deg} 100 100)`}>
          <ellipse
            cx="100"
            cy="76"
            rx="7"
            ry="16"
            fill="currentColor"
            opacity="0.2"
          />
          <ellipse
            cx="100"
            cy="56"
            rx="4"
            ry="9"
            fill="currentColor"
            opacity="0.15"
          />
        </g>
      ))}
      {DOT_POSITIONS.map(([cx, cy]) => (
        <circle
          key={`dot-${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="2"
          fill="currentColor"
          opacity="0.2"
        />
      ))}
    </svg>
  );
}

const HERO_WATERMARK_POSITIONS = [
  "top-10 left-10",
  "top-10 right-10",
  "top-1/4 left-1/4",
  "top-1/4 right-1/4",
  "top-1/2 left-1/3",
  "top-1/2 right-1/3",
  "bottom-1/4 left-10",
  "bottom-1/4 right-10",
  "bottom-10 left-1/4",
  "bottom-10 right-1/4",
  "top-3/4 left-1/2",
  "bottom-0 right-0",
] as const;

function WaveDivider({
  fill,
  className,
}: { fill: string; className?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className ?? ""}`}>
      <svg
        aria-hidden="true"
        role="presentation"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="w-full h-12 md:h-16"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

const WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

function WaSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`fill-current ${className ?? ""}`}
      aria-hidden="true"
    >
      <path d={WA_PATH} />
    </svg>
  );
}

const serviceCategories = [
  {
    category: "Threading & Hair",
    emoji: "✂️",
    items: [
      {
        id: "threading",
        icon: <Scissors className="w-5 h-5" />,
        title: "Threading",
        description:
          "Precise eyebrow & facial threading for a clean, defined look.",
        priceLabel: "₹40",
        serviceType: ServiceType.waxing,
      },
      {
        id: "forehead",
        icon: <Sparkles className="w-5 h-5" />,
        title: "Forehead Threading",
        description:
          "Expert forehead shaping and hair removal for a smooth finish.",
        priceLabel: "₹50",
        serviceType: ServiceType.waxing,
      },
      {
        id: "haircut",
        icon: <Scissors className="w-5 h-5" />,
        title: "Haircut",
        description:
          "Stylish, precise cuts tailored to your face shape and personality.",
        priceLabel: "Starting ₹250",
        serviceType: ServiceType.hairStyling,
      },
    ],
  },
  {
    category: "Skin & Body",
    emoji: "✨",
    items: [
      {
        id: "wax",
        icon: <Gem className="w-5 h-5" />,
        title: "Waxing",
        description:
          "Smooth skin with gentle, effective full-body and facial waxing.",
        priceLabel: "Starting ₹500",
        serviceType: ServiceType.waxing,
      },
      {
        id: "facial",
        icon: <Star className="w-5 h-5" />,
        title: "Facial",
        description:
          "Rejuvenating facial treatments with premium products for glowing skin.",
        priceLabel: "Starting ₹1,500",
        serviceType: ServiceType.facials,
      },
    ],
  },
  {
    category: "Bridal & Special",
    emoji: "👰",
    items: [
      {
        id: "bridalMakeup",
        icon: <Award className="w-5 h-5" />,
        title: "Bridal Makeup",
        description:
          "Stunning, long-lasting bridal looks that make your special day unforgettable.",
        priceLabel: "Starting ₹6,000",
        serviceType: ServiceType.bridalPackage,
      },
      {
        id: "mehandi",
        icon: <Heart className="w-5 h-5" />,
        title: "Mehandi",
        description:
          "Intricate henna designs crafted with love for weddings and celebrations.",
        priceLabel: "Starting ₹500",
        serviceType: ServiceType.bridalPackage,
      },
      {
        id: "nailArt",
        icon: <Sparkles className="w-5 h-5" />,
        title: "Nail Art",
        description:
          "Beautiful nail designs from simple elegance to intricate masterpieces.",
        priceLabel: "Starting ₹250",
        serviceType: ServiceType.manicurePedicure,
      },
    ],
  },
  {
    category: "Rental Services",
    emoji: "👑",
    items: [
      {
        id: "lehenga",
        icon: <Gem className="w-5 h-5" />,
        title: "Bridal Lehenga / Saree on Rent",
        description:
          "Designer and bridal lehengas & sarees available for rent for all occasions.",
        priceLabel: "Starting ₹1,000",
        serviceType: ServiceType.bridalPackage,
      },
      {
        id: "jewellery",
        icon: <Star className="w-5 h-5" />,
        title: "Bridal Jewellery on Rent",
        description:
          "Exquisite bridal jewellery sets available for rent to complete your look.",
        priceLabel: "Starting ₹1,000",
        serviceType: ServiceType.bridalPackage,
      },
    ],
  },
];

const allServices = serviceCategories.flatMap((cat) => cat.items);

const galleryItems = [
  {
    img: "/assets/generated/gallery-facial.dim_400x300.jpg",
    alt: "Facial Treatment",
    label: "Facials & Skincare",
  },
  {
    img: "/assets/generated/gallery-bridal.dim_400x300.jpg",
    alt: "Bridal Makeup",
    label: "Bridal Package",
  },
  {
    img: "/assets/generated/gallery-hair.dim_400x300.jpg",
    alt: "Hair Styling",
    label: "Hair Styling",
  },
  {
    img: "/assets/generated/gallery-manicure.dim_400x300.jpg",
    alt: "Manicure & Pedicure",
    label: "Nail Art",
  },
  {
    img: "/assets/generated/gallery-waxing.dim_400x300.jpg",
    alt: "Waxing Services",
    label: "Waxing & Threading",
  },
  {
    img: "/assets/generated/gallery-makeup.dim_400x300.jpg",
    alt: "Professional Makeup",
    label: "Makeup Artistry",
  },
];

const navLinks = ["Home", "Services", "Gallery", "Appointments", "Contact"];

function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919693204116"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-ocid="whatsapp.button"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20bc5a] text-white rounded-full shadow-lg px-4 py-3 transition-colors"
    >
      <WaSvg className="w-6 h-6" />
      <span className="font-semibold text-sm hidden sm:block">WhatsApp</span>
    </motion.a>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "" as ServiceType | "",
    date: "",
    time: "",
    message: "",
  });

  const bookMutation = useBookAppointment();

  const sectionRefs = {
    Home: useRef<HTMLElement>(null),
    Services: useRef<HTMLElement>(null),
    Gallery: useRef<HTMLElement>(null),
    Appointments: useRef<HTMLElement>(null),
    Contact: useRef<HTMLElement>(null),
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (section: string) => {
    sectionRefs[section as keyof typeof sectionRefs]?.current?.scrollIntoView({
      behavior: "smooth",
    });
    setMobileMenuOpen(false);
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.phone ||
      !formData.service ||
      !formData.date
    ) {
      toast.error("Please fill all required fields.");
      return;
    }
    const dateTimeStr = `${formData.date}T${formData.time || "10:00"}:00`;
    const preferredDateTime =
      BigInt(new Date(dateTimeStr).getTime()) * BigInt(1_000_000);
    try {
      await bookMutation.mutateAsync({
        name: formData.name,
        phoneNumber: formData.phone,
        service: formData.service as ServiceType,
        preferredDateTime,
        message: formData.message,
      });
      setBookingSuccess(true);
      setFormData({
        name: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        message: "",
      });
      toast.success(
        "🌸 Appointment booked successfully! We'll contact you soon.",
      );
    } catch {
      toast.error("Booking failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Toaster position="top-right" richColors />
      <WhatsAppButton />

      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-md border-b border-border"
            : "bg-white/95 backdrop-blur-sm"
        }`}
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              type="button"
              onClick={() => scrollTo("Home")}
              data-ocid="nav.link"
              className="focus:outline-none"
              aria-label="Go to home"
            >
              <img
                src="/assets/generated/nitya-logo-pink-transparent.dim_400x200.png"
                alt="Nitya Beauty Parlour"
                className="h-10 lg:h-12 w-auto object-contain"
              />
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link}
                  onClick={() => scrollTo(link)}
                  data-ocid="nav.link"
                  className="text-text-dark hover:text-rose font-medium px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  {link}
                </button>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+919693204116"
                data-ocid="nav.link"
                className="flex items-center gap-1.5 text-rose font-semibold text-sm hover:text-rose-dark transition-colors"
              >
                <Phone className="w-4 h-4" />
                9693204116
              </a>
              <Button
                onClick={() => scrollTo("Appointments")}
                data-ocid="nav.primary_button"
                size="sm"
                className="bg-rose hover:bg-rose-dark text-white font-semibold rounded-full px-5"
              >
                Book Now
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              data-ocid="nav.toggle"
              aria-label="Toggle navigation"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-text-dark hover:bg-blush transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white border-t border-border overflow-hidden"
            >
              <div className="px-5 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link}
                    onClick={() => scrollTo(link)}
                    className="text-left text-text-dark hover:text-rose font-medium py-3 border-b border-border last:border-0 text-sm transition-colors"
                  >
                    {link}
                  </button>
                ))}
                <div className="flex items-center gap-2 py-2">
                  <Phone className="w-4 h-4 text-rose" />
                  <a
                    href="tel:+919693204116"
                    className="text-rose font-semibold text-sm"
                  >
                    9693204116
                  </a>
                </div>
                <Button
                  onClick={() => scrollTo("Appointments")}
                  data-ocid="nav.primary_button"
                  className="mt-2 bg-rose hover:bg-rose-dark text-white font-semibold rounded-full"
                >
                  Book Appointment
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section
        ref={sectionRefs.Home}
        id="home"
        className="relative pt-16 min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-rose/80 via-rose-light/70 to-blush"
      >
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {HERO_WATERMARK_POSITIONS.map((pos) => (
            <FloralWatermark
              key={pos}
              className={`absolute w-40 h-40 text-white/15 ${pos}`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-dark/20 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <div className="mb-4">
                <img
                  src="/assets/generated/nitya-logo-pink-transparent.dim_400x200.png"
                  alt="Nitya Beauty Parlour"
                  className="h-20 lg:h-24 w-auto object-contain"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white/90 border border-rose/30 rounded-full px-4 py-2 mb-4 shadow-sm"
              >
                <Home className="w-4 h-4 text-rose" />
                <span className="text-rose-dark text-sm font-semibold">
                  🏠 Home Visit Available
                </span>
              </motion.div>

              <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-3 text-white drop-shadow-sm">
                Luxury Beauty
                <br />
                <span className="text-white/80 italic">at Your</span>
                <br />
                Fingertips
              </h1>

              <p className="text-white/85 leading-relaxed mb-8 max-w-lg text-base">
                Experience the finest beauty treatments crafted specially for
                you. From radiant facials to breathtaking bridal packages — we
                bring out your most beautiful self.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => scrollTo("Appointments")}
                  data-ocid="hero.primary_button"
                  size="lg"
                  className="bg-white hover:bg-white/90 text-rose-dark font-semibold px-8 rounded-full h-12 text-base shadow-lg"
                >
                  Book Appointment
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
                <Button
                  onClick={() => scrollTo("Services")}
                  data-ocid="hero.secondary_button"
                  size="lg"
                  variant="outline"
                  className="border-white/50 text-white hover:bg-white/15 hover:border-white rounded-full h-12 px-8 text-base"
                >
                  Explore Services
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap gap-8">
                {[
                  {
                    icon: <Users className="w-5 h-5" />,
                    value: "5000+",
                    label: "Happy Clients",
                  },
                  {
                    icon: <Award className="w-5 h-5" />,
                    value: "10+ Yrs",
                    label: "Experience",
                  },
                  {
                    icon: <Star className="w-5 h-5 fill-white text-white" />,
                    value: "4.9",
                    label: "Rating",
                  },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                      {s.icon}
                    </div>
                    <div>
                      <div className="font-serif font-bold text-white text-xl leading-none">
                        {s.value}
                      </div>
                      <div className="text-white/60 text-xs mt-0.5">
                        {s.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
                <img
                  src="/assets/generated/salon-hero.dim_800x600.jpg"
                  alt="Nitya Beauty Parlour Interior"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-dark/40 to-transparent" />
                <div className="absolute inset-0 rounded-3xl ring-2 ring-white/30" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg p-4 border border-rose/20"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 bg-blush rounded-full flex items-center justify-center">
                    <Home className="w-5 h-5 text-rose" />
                  </div>
                  <div>
                    <div className="font-semibold text-text-dark text-sm">
                      Home Visit
                    </div>
                    <div className="text-warm-gray text-xs">Available!</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute -top-4 -right-4 bg-rose rounded-2xl shadow-lg p-4 text-white"
              >
                <Clock className="w-6 h-6 mb-1" />
                <div className="text-xs font-semibold">Open Daily</div>
                <div className="text-xs opacity-80">9AM – 8PM</div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <WaveDivider fill="oklch(0.98 0.008 30)" />
        </div>
      </section>

      {/* HOME VISIT BANNER */}
      <section className="bg-background py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-gradient-to-r from-rose/10 via-blush to-rose/10 border border-rose/25 rounded-2xl px-6 py-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-rose/15 rounded-full flex items-center justify-center">
                <Home className="w-6 h-6 text-rose" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-text-dark text-lg">
                  Home Visit Available!
                </h3>
                <p className="text-warm-gray text-sm">
                  Get salon services at your doorstep. Call or WhatsApp us!
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <a
                href="tel:+919693204116"
                data-ocid="homevisit.button"
                className="flex items-center gap-2 bg-rose text-white font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-rose-dark transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call: 9693204116
              </a>
              <a
                href="https://wa.me/919693204116"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="homevisit.button"
                className="flex items-center gap-2 bg-[#25D366] text-white font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-[#20bc5a] transition-colors"
              >
                <WaSvg className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        ref={sectionRefs.Services}
        id="services"
        className="py-16 lg:py-24 bg-background relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-blush border border-rose/25 rounded-full px-4 py-1.5 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-rose" />
              <span className="text-rose text-xs font-medium tracking-wider uppercase">
                What We Offer
              </span>
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-text-dark mb-4">
              Our Services & Prices
            </h2>
            <p className="text-warm-gray max-w-xl mx-auto text-sm leading-relaxed">
              Premium beauty services at affordable prices. Home visits also
              available!
            </p>
          </motion.div>

          {serviceCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="mb-10"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{cat.emoji}</span>
                <h3 className="font-serif font-bold text-text-dark text-2xl">
                  {cat.category}
                </h3>
                <div className="flex-1 h-px bg-border" />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.items.map((service, i) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    data-ocid={`services.item.${catIdx * 3 + i + 1}`}
                    className="group bg-white border border-border rounded-2xl p-5 hover:shadow-card hover:border-rose/30 transition-all duration-300 relative overflow-hidden"
                  >
                    <FloralWatermark className="absolute -top-4 -right-4 w-20 h-20 text-rose/10 pointer-events-none" />
                    <div className="flex items-start gap-3 relative z-10">
                      <div className="w-10 h-10 bg-blush rounded-xl flex items-center justify-center text-rose shrink-0 group-hover:bg-rose group-hover:text-white transition-all duration-300">
                        {service.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-text-dark text-base leading-tight mb-1">
                          {service.title}
                        </h4>
                        <p className="text-warm-gray text-xs leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 relative z-10">
                      <span className="text-rose font-bold text-sm bg-blush px-3 py-1.5 rounded-full">
                        {service.priceLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            service: service.serviceType,
                          }));
                          scrollTo("Appointments");
                        }}
                        data-ocid={`services.button.${catIdx * 3 + i + 1}`}
                        className="text-rose hover:text-rose-dark text-xs font-semibold flex items-center gap-1 transition-colors"
                      >
                        Book <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section
        ref={sectionRefs.Gallery}
        id="gallery"
        className="py-20 lg:py-28 bg-blush relative overflow-hidden"
      >
        <FloralWatermark className="absolute top-10 left-10 w-40 h-40 text-rose/10 pointer-events-none" />
        <FloralWatermark className="absolute bottom-10 right-10 w-40 h-40 text-rose/10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-white border border-rose/20 rounded-full px-4 py-1.5 mb-4">
              <Heart className="w-3.5 h-3.5 text-rose fill-rose" />
              <span className="text-rose text-xs font-medium tracking-wider uppercase">
                Our Work
              </span>
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-text-dark mb-4">
              Our Gallery
            </h2>
            <p className="text-warm-gray max-w-xl mx-auto text-sm leading-relaxed">
              A glimpse of the beauty we create every day at Nitya Beauty
              Parlour.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.alt}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-ocid={`gallery.item.${i + 1}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-card hover:shadow-lg transition-all duration-500 cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-dark/70 via-rose/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block bg-rose text-white font-semibold text-sm px-4 py-1.5 rounded-full">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* APPOINTMENT BOOKING */}
      <section
        ref={sectionRefs.Appointments}
        id="appointments"
        className="py-20 lg:py-28 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/generated/salon-hero.dim_800x600.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-rose-dark/85" />
          <FloralWatermark className="absolute top-0 left-0 w-52 h-52 text-white/5 pointer-events-none" />
          <FloralWatermark className="absolute bottom-0 right-0 w-52 h-52 text-white/5 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-full px-4 py-1.5 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-rose-light" />
              <span className="text-rose-light text-xs font-medium tracking-wider uppercase">
                Ready to Transform?
              </span>
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-3">
              Book Your Appointment
            </h2>
            <p className="text-white/70 max-w-lg mx-auto text-sm">
              Reserve your spot at Nitya Beauty Parlour. Home visits also
              available!
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {bookingSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                data-ocid="booking.success_state"
                className="bg-white/10 backdrop-blur-md border border-white/25 rounded-2xl p-12 text-center"
              >
                <div className="w-20 h-20 bg-rose-light rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-10 h-10 text-rose-dark fill-rose-dark" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-white mb-3">
                  Booking Confirmed! 🌸
                </h3>
                <p className="text-white/75 mb-6">
                  Thank you for choosing Nitya Beauty Parlour. We will contact
                  you shortly to confirm your appointment.
                </p>
                <Button
                  onClick={() => setBookingSuccess(false)}
                  className="bg-white hover:bg-white/90 text-rose-dark font-semibold rounded-full px-8"
                >
                  Book Another Appointment
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-8"
                data-ocid="booking.panel"
              >
                <form
                  onSubmit={handleBooking}
                  className="grid sm:grid-cols-2 gap-5"
                >
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="name"
                      className="text-white/90 text-sm font-medium"
                    >
                      Full Name <span className="text-rose-light">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Priya Sharma"
                      required
                      data-ocid="booking.input"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/35 focus:border-rose-light focus-visible:ring-rose-light/30"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="phone"
                      className="text-white/90 text-sm font-medium"
                    >
                      Phone Number <span className="text-rose-light">*</span>
                    </Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, phone: e.target.value }))
                      }
                      placeholder="+91 96932 04116"
                      required
                      data-ocid="booking.input"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/35 focus:border-rose-light focus-visible:ring-rose-light/30"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-white/90 text-sm font-medium">
                      Service <span className="text-rose-light">*</span>
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(v) =>
                        setFormData((p) => ({
                          ...p,
                          service: v as ServiceType,
                        }))
                      }
                    >
                      <SelectTrigger
                        data-ocid="booking.select"
                        className="bg-white/10 border-white/20 text-white focus:border-rose-light focus:ring-rose-light/30"
                      >
                        <SelectValue placeholder="Choose a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {allServices.map((s) => (
                          <SelectItem key={s.id} value={s.serviceType}>
                            {s.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="date"
                      className="text-white/90 text-sm font-medium"
                    >
                      Preferred Date <span className="text-rose-light">*</span>
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, date: e.target.value }))
                      }
                      required
                      min={new Date().toISOString().split("T")[0]}
                      data-ocid="booking.input"
                      className="bg-white/10 border-white/20 text-white focus:border-rose-light focus-visible:ring-rose-light/30 [color-scheme:dark]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="time"
                      className="text-white/90 text-sm font-medium"
                    >
                      Preferred Time
                    </Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, time: e.target.value }))
                      }
                      data-ocid="booking.input"
                      className="bg-white/10 border-white/20 text-white focus:border-rose-light focus-visible:ring-rose-light/30 [color-scheme:dark]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="text-white/90 text-sm font-medium"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="Any special requests or notes..."
                      rows={1}
                      data-ocid="booking.textarea"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/35 focus:border-rose-light focus-visible:ring-rose-light/30 resize-none"
                    />
                  </div>

                  <div className="sm:col-span-2 mt-2">
                    <Button
                      type="submit"
                      disabled={bookMutation.isPending}
                      data-ocid="booking.submit_button"
                      size="lg"
                      className="w-full bg-white hover:bg-white/90 text-rose-dark font-semibold rounded-full h-12 text-base"
                    >
                      {bookMutation.isPending ? (
                        <span
                          className="flex items-center gap-2"
                          data-ocid="booking.loading_state"
                        >
                          <div className="w-4 h-4 border-2 border-rose/30 border-t-rose rounded-full animate-spin" />
                          Booking Your Appointment...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Heart className="w-4 h-4 fill-rose text-rose" />
                          Confirm Appointment
                        </span>
                      )}
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        ref={sectionRefs.Contact}
        id="contact"
        className="bg-footer-bg text-white relative overflow-hidden"
        data-ocid="contact.section"
      >
        <FloralWatermark className="absolute top-10 left-10 w-48 h-48 text-white/5 pointer-events-none" />
        <FloralWatermark className="absolute bottom-10 right-10 w-48 h-48 text-white/5 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="lg:col-span-1">
              <img
                src="/assets/generated/nitya-logo-pink-transparent.dim_400x200.png"
                alt="Nitya Beauty Parlour"
                className="h-16 w-auto object-contain mb-5 brightness-150"
              />
              <p className="text-white/60 text-sm leading-relaxed">
                Your trusted beauty partner. Premium services at affordable
                prices. Home visits available!
              </p>
              <div className="flex gap-3 mt-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.link"
                  aria-label="Instagram"
                  className="w-9 h-9 bg-white/10 hover:bg-rose rounded-lg flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.link"
                  aria-label="Facebook"
                  className="w-9 h-9 bg-white/10 hover:bg-rose rounded-lg flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919693204116"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.link"
                  aria-label="WhatsApp"
                  className="w-9 h-9 bg-white/10 hover:bg-[#25D366] rounded-lg flex items-center justify-center transition-colors"
                >
                  <WaSvg className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-serif font-semibold text-white mb-5 text-lg">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link)}
                      data-ocid="contact.link"
                      className="text-white/55 hover:text-rose-light text-sm transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-semibold text-white mb-5 text-lg">
                Contact Us
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-rose-light mt-0.5 shrink-0" />
                  <span className="text-white/60 text-sm">
                    Nitya Beauty Parlour,
                    <br />
                    Viswakarma Colony, Tughlakabad,
                    <br />
                    Delhi - 110044
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-rose-light shrink-0" />
                  <a
                    href="tel:+919693204116"
                    data-ocid="contact.link"
                    className="text-white/60 hover:text-rose-light text-sm transition-colors font-medium"
                  >
                    +91 9693204116
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <WaSvg className="w-4 h-4 text-[#25D366] shrink-0" />
                  <a
                    href="https://wa.me/919693204116"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="contact.link"
                    className="text-white/60 hover:text-[#25D366] text-sm transition-colors"
                  >
                    WhatsApp: 9693204116
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-rose-light shrink-0" />
                  <span className="text-white/60 text-sm">
                    Mon–Sun: 9:00 AM – 8:00 PM
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Home className="w-4 h-4 text-rose-light shrink-0" />
                  <span className="text-white/60 text-sm font-medium">
                    Home Visit Available
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-semibold text-white mb-5 text-lg">
                Book Now
              </h4>
              <p className="text-white/55 text-sm mb-4">
                Call or WhatsApp us for appointments. Home visits available!
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+919693204116"
                  data-ocid="contact.button"
                  className="flex items-center gap-2 bg-rose hover:bg-rose-light justify-center text-white font-semibold text-sm rounded-full py-2.5 px-5 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call: 9693204116
                </a>
                <a
                  href="https://wa.me/919693204116"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.button"
                  className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20bc5a] justify-center text-white font-semibold text-sm rounded-full py-2.5 px-5 transition-colors"
                >
                  <WaSvg className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-sm">
            © {new Date().getFullYear()} Nitya Beauty Parlour. All rights
            reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built with{" "}
            <Heart className="w-3 h-3 inline fill-rose-light text-rose-light" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-light hover:text-rose transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
