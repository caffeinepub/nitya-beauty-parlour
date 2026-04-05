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
  Mail,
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

// ─── SVG Helpers ──────────────────────────────────────────────────────────────

const FLORAL_ANGLES = [0, 60, 120, 180, 240, 300];
const DOT_POSITIONS: [number, number][] = [
  [20, 20],
  [180, 20],
  [20, 180],
  [180, 180],
];

function FloralWatermark({
  className,
  style,
}: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      aria-hidden="true"
      role="presentation"
      className={className}
      style={style}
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

// Diamond-dot-diamond SVG ornament
function DiamondOrnament({
  className,
  style,
}: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 160 16"
      className={className}
      style={style}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line
        x1="0"
        y1="8"
        x2="55"
        y2="8"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.5"
      />
      <polygon
        points="60,8 66,4 72,8 66,12"
        fill="currentColor"
        opacity="0.6"
      />
      <circle cx="80" cy="8" r="3" fill="currentColor" />
      <polygon
        points="88,8 94,4 100,8 94,12"
        fill="currentColor"
        opacity="0.6"
      />
      <line
        x1="105"
        y1="8"
        x2="160"
        y2="8"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.5"
      />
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
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-14 md:h-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1350,20 1440,40 L1440,80 L0,80 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

const WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

function WaSvg({
  className,
  style,
}: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`fill-current ${className ?? ""}`}
      style={style}
      aria-hidden="true"
    >
      <path d={WA_PATH} />
    </svg>
  );
}

// ─── Data ──────────────────────────────────────────────────────────────────────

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
    category: "Professional Makeup & Hair Styling",
    emoji: "💄",
    items: [
      {
        id: "partyMakeup",
        icon: <Sparkles className="w-5 h-5" />,
        title: "Party Makeup",
        description:
          "Glamorous, long-lasting party makeup for every celebration and event.",
        priceLabel: "Starting ₹1,500",
        serviceType: ServiceType.makeup,
      },
      {
        id: "engagementMakeup",
        icon: <Heart className="w-5 h-5" />,
        title: "Engagement Makeup",
        description:
          "Radiant and elegant makeup for your special engagement day.",
        priceLabel: "Starting ₹3,000",
        serviceType: ServiceType.makeup,
      },
      {
        id: "receptionMakeup",
        icon: <Award className="w-5 h-5" />,
        title: "Reception Makeup",
        description:
          "Stunning reception looks with premium HD and airbrush techniques.",
        priceLabel: "Starting ₹4,000",
        serviceType: ServiceType.makeup,
      },
      {
        id: "hairBlowDry",
        icon: <Scissors className="w-5 h-5" />,
        title: "Hair Blow Dry & Setting",
        description:
          "Professional blow dry and styling for a sleek, voluminous finish.",
        priceLabel: "Starting ₹300",
        serviceType: ServiceType.hairStyling,
      },
      {
        id: "hairStraightening",
        icon: <Gem className="w-5 h-5" />,
        title: "Hair Straightening",
        description:
          "Smooth, frizz-free straight hair using professional-grade tools.",
        priceLabel: "Starting ₹250",
        serviceType: ServiceType.hairStyling,
      },
      {
        id: "permanentHairStraightening",
        icon: <Sparkles className="w-5 h-5" />,
        title: "Permanent Hair Straightening",
        description:
          "Long-lasting silky smooth straight hair with professional keratin & rebonding treatment.",
        priceLabel: "Starting ₹5,000",
        serviceType: ServiceType.hairStyling,
      },
      {
        id: "hairCurls",
        icon: <Star className="w-5 h-5" />,
        title: "Hair Curling & Waves",
        description:
          "Beautiful curls and waves crafted to complement your style perfectly.",
        priceLabel: "Starting ₹500",
        serviceType: ServiceType.hairStyling,
      },
      {
        id: "hairUpdo",
        icon: <Sparkles className="w-5 h-5" />,
        title: "Bridal Bun & Updo",
        description:
          "Elegant bridal buns, updos and traditional hairstyles for every occasion.",
        priceLabel: "Starting ₹800",
        serviceType: ServiceType.hairStyling,
      },
      {
        id: "sareedrap",
        icon: <Heart className="w-5 h-5" />,
        title: "Saree Draping",
        description:
          "Expert saree draping in various styles — Bengali, Gujarati, Maharashtrian and more.",
        priceLabel: "Starting ₹300",
        serviceType: ServiceType.bridalPackage,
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
    tall: true,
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
    tall: true,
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
    tall: true,
  },
];

const navLinks = ["Home", "Services", "Gallery", "Appointments", "Contact"];

// ─── Components ────────────────────────────────────────────────────────────────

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

// Elegant section heading with ornament
function SectionHeading({
  badge,
  title,
  subtitle,
  light = false,
  tagline,
}: {
  badge: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  tagline?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-14"
    >
      <span
        className={`inline-flex items-center gap-2 text-xs label-caps px-4 py-1.5 rounded-full mb-5 border ${
          light
            ? "bg-white/15 border-white/30 text-gold"
            : "bg-wine/8 border-wine/20 text-wine"
        }`}
      >
        <Sparkles className="w-3 h-3" />
        {badge}
      </span>

      <h2
        className={`font-serif text-4xl lg:text-5xl xl:text-6xl font-semibold mb-4 ${
          light ? "text-white" : "text-wine"
        }`}
      >
        {title}
      </h2>

      {tagline && (
        <p
          className={`font-cormorant text-2xl lg:text-3xl mb-4 ${
            light ? "text-gold" : "text-gold-dark"
          }`}
        >
          {tagline}
        </p>
      )}

      <DiamondOrnament
        className={`w-40 mx-auto mb-4 ${
          light ? "text-gold" : "text-gold-dark"
        }`}
      />

      {subtitle && (
        <p
          className={`max-w-xl mx-auto text-sm leading-relaxed font-light ${
            light ? "text-white/70" : "text-text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────────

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

      {/* ── NAVBAR ────────────────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? "bg-white/98 shadow-card backdrop-blur-md border-b border-gold/30"
            : "bg-white/95 backdrop-blur-sm"
        }`}
        style={
          scrolled ? { borderTop: "2px solid oklch(0.82 0.09 75 / 0.7)" } : {}
        }
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              type="button"
              onClick={() => scrollTo("Home")}
              data-ocid="nav.link"
              className="focus:outline-none"
              aria-label="Go to home"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="/assets/generated/nitya-logo-transparent.dim_400x400.png"
                    alt="Nitya Beauty Parlour Logo"
                    className="w-11 h-11 rounded-full object-cover"
                    style={{ border: "2px solid oklch(0.82 0.09 75)" }}
                  />
                </div>
                <div className="hidden sm:block">
                  <div
                    className="font-serif italic font-semibold leading-none text-sm"
                    style={{ color: "oklch(0.35 0.12 8)" }}
                  >
                    Nitya
                  </div>
                  <div
                    className="text-xs font-light tracking-widest label-caps"
                    style={{
                      color: "oklch(0.52 0.04 30)",
                      letterSpacing: "0.12em",
                    }}
                  >
                    Beauty Parlour
                  </div>
                </div>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link}
                  onClick={() => scrollTo(link)}
                  data-ocid="nav.link"
                  className="nav-link-hover text-text-muted hover:text-wine font-light px-4 py-2 text-sm transition-colors relative"
                >
                  {link}
                </button>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+919693204116"
                data-ocid="nav.link"
                className="flex items-center gap-1.5 text-sm font-medium transition-colors"
                style={{ color: "oklch(0.35 0.12 8)" }}
              >
                <Phone className="w-4 h-4" />
                9693204116
              </a>
              <Button
                onClick={() => scrollTo("Appointments")}
                data-ocid="nav.primary_button"
                size="sm"
                className="rounded-full px-6 font-medium text-sm"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.35 0.12 8), oklch(0.22 0.09 8))",
                  color: "oklch(0.97 0.025 350)",
                }}
              >
                Book Now
              </Button>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              data-ocid="nav.toggle"
              aria-label="Toggle navigation"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors"
              style={{ color: "oklch(0.35 0.12 8)" }}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white overflow-hidden"
              style={{ borderTop: "1px solid oklch(0.90 0.025 40)" }}
            >
              <div className="px-5 py-4 flex flex-col gap-0.5">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link}
                    onClick={() => scrollTo(link)}
                    className="text-left font-light py-3 text-sm transition-colors"
                    style={{
                      color: "oklch(0.18 0.03 20)",
                      borderBottom: "1px solid oklch(0.94 0.018 50)",
                    }}
                  >
                    {link}
                  </button>
                ))}
                <div className="flex items-center gap-2 py-3">
                  <Phone
                    className="w-4 h-4"
                    style={{ color: "oklch(0.35 0.12 8)" }}
                  />
                  <a
                    href="tel:+919693204116"
                    className="font-medium text-sm"
                    style={{ color: "oklch(0.35 0.12 8)" }}
                  >
                    9693204116
                  </a>
                </div>
                <Button
                  onClick={() => scrollTo("Appointments")}
                  data-ocid="nav.primary_button"
                  className="mt-2 rounded-full font-medium"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.35 0.12 8), oklch(0.22 0.09 8))",
                    color: "oklch(0.97 0.025 350)",
                  }}
                >
                  Book Appointment
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        ref={sectionRefs.Home}
        id="home"
        className="relative pt-16 min-h-screen flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(150deg, oklch(0.97 0.025 350) 0%, oklch(0.94 0.035 10) 40%, oklch(0.95 0.028 0) 70%, oklch(0.97 0.022 350) 100%)",
        }}
      >
        {/* Watermarks */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {HERO_WATERMARK_POSITIONS.map((pos) => (
            <FloralWatermark
              key={pos}
              className={`absolute w-40 h-40 ${pos}`}
              style={{ color: "oklch(0.35 0.12 8)" }}
            />
          ))}
        </div>

        {/* Gold shimmer line */}
        <div
          className="absolute top-16 left-0 right-0 h-px shimmer-gold"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              {/* Logo pulse */}
              <motion.div
                className="mb-8 flex justify-start"
                animate={{ scale: [1, 1.03, 1], opacity: [0.9, 1, 0.9] }}
                transition={{
                  duration: 3.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <div
                  className="relative rounded-full p-1"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.82 0.09 75), oklch(0.65 0.10 68), oklch(0.82 0.09 75))",
                    boxShadow: "0 8px 32px oklch(0.82 0.09 75 / 0.35)",
                  }}
                >
                  <img
                    src="/assets/generated/nitya-logo-transparent.dim_400x400.png"
                    alt="Nitya Beauty Parlour Logo"
                    className="w-28 h-28 rounded-full object-cover"
                    style={{ border: "3px solid white" }}
                  />
                </div>
              </motion.div>

              {/* Home visit badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="inline-flex items-center gap-2.5 rounded-full px-5 py-2 mb-6 shadow-md"
                style={{
                  background: "white",
                  border: "1px solid oklch(0.82 0.09 75 / 0.4)",
                  boxShadow: "0 4px 16px oklch(0.82 0.09 75 / 0.15)",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full pulse-dot"
                  style={{ background: "#22c55e" }}
                />
                <Home
                  className="w-3.5 h-3.5"
                  style={{ color: "oklch(0.35 0.12 8)" }}
                />
                <span
                  className="text-xs font-medium label-caps"
                  style={{ color: "oklch(0.35 0.12 8)" }}
                >
                  Home Visit Available
                </span>
              </motion.div>

              {/* Headline */}
              <h1
                className="font-serif leading-tight mb-2"
                style={{ color: "oklch(0.35 0.12 8)" }}
              >
                <span className="block text-5xl lg:text-6xl xl:text-7xl font-semibold">
                  Nitya Professional
                </span>
                <span
                  className="block text-4xl lg:text-5xl xl:text-6xl italic"
                  style={{ color: "oklch(0.48 0.10 8)" }}
                >
                  Beauty Parlour
                </span>
              </h1>

              {/* Ornament */}
              <DiamondOrnament
                className="w-48 my-5"
                style={{ color: "oklch(0.82 0.09 75)" }}
              />

              {/* Tagline in Cormorant */}
              <p
                className="font-cormorant text-2xl mb-4"
                style={{ color: "oklch(0.48 0.10 8)" }}
              >
                Your beauty, our artistry
              </p>

              <p
                className="leading-relaxed mb-8 max-w-lg text-base font-light"
                style={{ color: "oklch(0.38 0.06 20)" }}
              >
                Experience the finest beauty treatments crafted specially for
                you. From radiant facials to breathtaking bridal packages — we
                bring out your most beautiful self.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => scrollTo("Appointments")}
                  data-ocid="hero.primary_button"
                  size="lg"
                  className="h-12 px-8 text-base rounded-full font-medium transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.35 0.12 8), oklch(0.22 0.09 8))",
                    color: "oklch(0.97 0.025 350)",
                    boxShadow: "0 8px 24px oklch(0.35 0.12 8 / 0.35)",
                  }}
                >
                  Book Appointment
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
                <Button
                  onClick={() => scrollTo("Services")}
                  data-ocid="hero.secondary_button"
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 text-base rounded-full font-medium transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    borderColor: "oklch(0.82 0.09 75 / 0.8)",
                    color: "oklch(0.35 0.12 8)",
                    background: "transparent",
                  }}
                >
                  Explore Services
                </Button>
              </div>

              {/* Stats */}
              <div className="mt-10 flex flex-wrap gap-8">
                {[
                  {
                    icon: <Users className="w-4 h-4" />,
                    value: "5000+",
                    label: "Happy Clients",
                  },
                  {
                    icon: <Award className="w-4 h-4" />,
                    value: "10+ Yrs",
                    label: "Experience",
                  },
                  {
                    icon: <Star className="w-4 h-4 fill-current" />,
                    value: "4.9",
                    label: "Rating",
                  },
                ].map((s, idx) => (
                  <div key={s.label} className="flex items-center gap-2.5">
                    {idx > 0 && (
                      <div
                        className="w-px h-10 mr-2"
                        style={{ background: "oklch(0.82 0.09 75 / 0.4)" }}
                      />
                    )}
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{
                        background: "oklch(0.35 0.12 8 / 0.08)",
                        color: "oklch(0.35 0.12 8)",
                      }}
                    >
                      {s.icon}
                    </div>
                    <div>
                      <div
                        className="font-serif font-semibold text-xl leading-none gold-underline"
                        style={{ color: "oklch(0.35 0.12 8)" }}
                      >
                        {s.value}
                      </div>
                      <div
                        className="text-xs font-light mt-1"
                        style={{ color: "oklch(0.52 0.04 30)" }}
                      >
                        {s.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <div
                className="relative rounded-xl overflow-hidden shadow-2xl aspect-[4/5]"
                style={{
                  boxShadow:
                    "0 24px 64px oklch(0.35 0.12 8 / 0.25), 0 4px 16px oklch(0.35 0.12 8 / 0.12)",
                }}
              >
                <img
                  src="/assets/generated/salon-hero.dim_800x600.jpg"
                  alt="Nitya Beauty Parlour Interior"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, oklch(0.22 0.09 8 / 0.5) 0%, transparent 60%)",
                  }}
                />
                <div
                  className="absolute inset-0 rounded-xl"
                  style={{
                    boxShadow: "inset 0 0 0 2px oklch(0.82 0.09 75 / 0.3)",
                  }}
                />
              </div>

              {/* Floating card: Home Visit */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -bottom-5 -left-5 rounded-xl shadow-luxury p-4"
                style={{
                  background: "white",
                  border: "1px solid oklch(0.82 0.09 75 / 0.3)",
                }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "oklch(0.35 0.12 8 / 0.08)" }}
                  >
                    <Home
                      className="w-5 h-5"
                      style={{ color: "oklch(0.35 0.12 8)" }}
                    />
                  </div>
                  <div>
                    <div
                      className="font-medium text-sm"
                      style={{ color: "oklch(0.18 0.03 20)" }}
                    >
                      Home Visit
                    </div>
                    <div
                      className="text-xs font-light"
                      style={{ color: "oklch(0.52 0.04 30)" }}
                    >
                      Available!
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating card: Hours */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute -top-4 -right-4 rounded-xl shadow-luxury p-4 text-white"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.35 0.12 8), oklch(0.22 0.09 8))",
                }}
              >
                <Clock
                  className="w-5 h-5 mb-1"
                  style={{ color: "oklch(0.82 0.09 75)" }}
                />
                <div className="text-xs font-semibold">Open Daily</div>
                <div
                  className="text-xs"
                  style={{ color: "oklch(0.82 0.09 75)" }}
                >
                  9AM – 8PM
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <WaveDivider fill="oklch(0.97 0.025 350)" />
        </div>
      </section>

      {/* ── HOW WE SERVE YOU ──────────────────────────────────────────────── */}
      <section className="bg-background py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Services"
            title="How We Serve You"
            tagline="Salon experience at your doorstep"
            subtitle="Book our expert beauticians for a home visit — we bring all professional tools and products to you."
          />

          <div className="grid gap-6 lg:gap-8">
            {/* Home Visit Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              data-ocid="homevisit.card"
              className="relative overflow-hidden rounded-xl group"
              style={{
                background:
                  "linear-gradient(145deg, oklch(0.35 0.12 8), oklch(0.22 0.09 8) 80%)",
                boxShadow: "0 16px 48px oklch(0.35 0.12 8 / 0.35)",
              }}
            >
              {/* Gold top accent */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.82 0.09 75), oklch(0.65 0.10 68), oklch(0.82 0.09 75))",
                }}
              />
              <FloralWatermark
                className="absolute -top-4 -right-4 w-40 h-40 pointer-events-none"
                style={{ color: "white", opacity: 0.05 }}
              />

              <div className="relative z-10 p-8 lg:p-10">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
                  style={{
                    background: "oklch(0.82 0.09 75 / 0.15)",
                    border: "1px solid oklch(0.82 0.09 75 / 0.3)",
                  }}
                >
                  <Home
                    className="w-8 h-8"
                    style={{ color: "oklch(0.82 0.09 75)" }}
                  />
                </div>

                <div
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-4"
                  style={{
                    background: "oklch(0.82 0.09 75 / 0.12)",
                    border: "1px solid oklch(0.82 0.09 75 / 0.25)",
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full pulse-dot"
                    style={{ background: "#22c55e" }}
                  />
                  <span
                    className="text-xs font-medium label-caps"
                    style={{ color: "oklch(0.82 0.09 75)" }}
                  >
                    Available Now
                  </span>
                </div>

                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-white mb-2">
                  Home Visit
                </h3>
                <p
                  className="font-cormorant text-xl mb-4"
                  style={{ color: "oklch(0.82 0.09 75)" }}
                >
                  Professional beauty at your doorstep
                </p>
                <p
                  className="text-sm leading-relaxed font-light mb-8"
                  style={{ color: "oklch(0.82 0.08 10 / 0.80)" }}
                >
                  Book our expert beauticians for home visit service. We come to
                  your doorstep with all professional tools and products. No
                  need to travel — we bring the salon experience to you!
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollTo("Appointments")}
                    data-ocid="homevisit.primary_button"
                    className="flex items-center gap-2 font-medium px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:scale-105"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.82 0.09 75), oklch(0.65 0.10 68))",
                      color: "oklch(0.18 0.03 20)",
                      boxShadow: "0 4px 16px oklch(0.82 0.09 75 / 0.35)",
                    }}
                  >
                    <Heart className="w-4 h-4" />
                    Book Now
                  </button>
                  <a
                    href="https://wa.me/919693204116"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="homevisit.button"
                    className="flex items-center gap-2 font-medium px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:scale-105"
                    style={{
                      background: "transparent",
                      border: "1px solid oklch(0.82 0.09 75 / 0.4)",
                      color: "white",
                    }}
                  >
                    <WaSvg className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────────────── */}
      <section
        ref={sectionRefs.Services}
        id="services"
        className="py-20 lg:py-28"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.97 0.025 350), oklch(0.95 0.030 10))",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="What We Offer"
            title="Our Services"
            tagline="Crafted with care, delivered with love"
            subtitle="Every service is performed by trained professionals using premium products for the finest results."
          />

          <div className="space-y-14">
            {serviceCategories.map((cat, catIdx) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              >
                {/* Category header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-3 flex-1">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.35 0.12 8), oklch(0.48 0.10 8))",
                        boxShadow: "0 4px 12px oklch(0.35 0.12 8 / 0.25)",
                      }}
                    >
                      {cat.emoji}
                    </div>
                    <h3
                      className="font-serif text-xl lg:text-2xl font-semibold"
                      style={{ color: "oklch(0.35 0.12 8)" }}
                    >
                      {cat.category}
                    </h3>
                  </div>
                  <div
                    className="flex-1 h-px"
                    style={{
                      background:
                        "linear-gradient(to right, oklch(0.82 0.09 75 / 0.4), transparent)",
                    }}
                  />
                </div>

                {/* Service cards grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.items.map((service, sIdx) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: sIdx * 0.05 }}
                      data-ocid={`services.item.${catIdx * 10 + sIdx + 1}`}
                      className="group relative rounded-xl p-5 transition-all duration-300 hover:shadow-luxury hover:-translate-y-0.5"
                      style={{
                        background: "oklch(0.99 0.005 60)",
                        borderLeft: "3px solid oklch(0.82 0.09 75)",
                        boxShadow: "0 2px 12px oklch(0.35 0.12 8 / 0.06)",
                      }}
                    >
                      {/* Icon */}
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center mb-4 text-white transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.35 0.12 8), oklch(0.48 0.10 8))",
                        }}
                      >
                        {service.icon}
                      </div>

                      <h4
                        className="font-serif font-semibold text-base mb-1.5"
                        style={{ color: "oklch(0.22 0.09 8)" }}
                      >
                        {service.title}
                      </h4>
                      <p
                        className="text-xs leading-relaxed font-light mb-4"
                        style={{ color: "oklch(0.52 0.04 30)" }}
                      >
                        {service.description}
                      </p>

                      {/* Price badge */}
                      <div
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.82 0.09 75), oklch(0.75 0.10 72))",
                          color: "oklch(0.18 0.03 20)",
                        }}
                      >
                        {service.priceLabel}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ───────────────────────────────────────────────────────── */}
      <section
        ref={sectionRefs.Gallery}
        id="gallery"
        className="py-20 lg:py-28 diagonal-texture"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.95 0.030 10), oklch(0.93 0.032 5), oklch(0.96 0.022 355))",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Work"
            title="Beauty Gallery"
            tagline="Every look tells a story"
            subtitle="A glimpse of the transformations we've created for our clients at Nitya Beauty Parlour."
          />

          {/* Masonry-style grid with alternating heights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.alt}
                initial={{ opacity: 0, scale: 0.93 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-ocid={`gallery.item.${i + 1}`}
                className={`group relative overflow-hidden rounded-xl cursor-pointer ${
                  item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
                style={{
                  boxShadow: "0 4px 20px oklch(0.35 0.12 8 / 0.12)",
                }}
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Dark overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(to top, oklch(0.14 0.03 10 / 0.85) 0%, oklch(0.35 0.12 8 / 0.30) 60%, transparent 100%)",
                  }}
                />
                {/* Gold border on hover */}
                <div
                  className="absolute inset-0 rounded-xl transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none"
                  style={{
                    boxShadow: "inset 0 0 0 2px oklch(0.82 0.09 75 / 0.7)",
                  }}
                />
                {/* Label slide up */}
                <div className="absolute inset-x-0 bottom-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span
                    className="inline-block font-medium text-sm px-4 py-1.5 rounded-full"
                    style={{
                      background: "oklch(0.82 0.09 75 / 0.15)",
                      border: "1px solid oklch(0.82 0.09 75 / 0.5)",
                      color: "oklch(0.91 0.05 75)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPOINTMENT BOOKING ───────────────────────────────────────────── */}
      <section
        ref={sectionRefs.Appointments}
        id="appointments"
        className="py-20 lg:py-28 relative overflow-hidden"
      >
        {/* Dark luxury backdrop */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/salon-hero.dim_800x600.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(150deg, oklch(0.22 0.09 8 / 0.95), oklch(0.14 0.03 10 / 0.97))",
            }}
          />
          {/* Subtle gold shimmer at top */}
          <div className="absolute top-0 left-0 right-0 h-1 shimmer-gold" />
          <FloralWatermark
            className="absolute top-0 left-0 w-56 h-56 pointer-events-none"
            style={{ color: "white", opacity: 0.04 }}
          />
          <FloralWatermark
            className="absolute bottom-0 right-0 w-56 h-56 pointer-events-none"
            style={{ color: "white", opacity: 0.04 }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Reserve Your Spot"
            title="Book Appointment"
            tagline="Your transformation begins here"
            subtitle="Reserve your spot at Nitya Beauty Parlour. Home visits also available!"
            light
          />

          <AnimatePresence mode="wait">
            {bookingSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                data-ocid="booking.success_state"
                className="rounded-xl p-12 text-center"
                style={{
                  background: "oklch(1 0 0 / 0.06)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid oklch(0.82 0.09 75 / 0.25)",
                }}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.82 0.09 75), oklch(0.65 0.10 68))",
                  }}
                >
                  <Heart className="w-10 h-10 text-white fill-white" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-white mb-3">
                  Booking Confirmed! 🌸
                </h3>
                <p className="text-white/70 mb-6 font-light">
                  Thank you for choosing Nitya Beauty Parlour. We will contact
                  you shortly to confirm your appointment.
                </p>
                <Button
                  onClick={() => setBookingSuccess(false)}
                  className="rounded-full px-8 font-medium"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.82 0.09 75), oklch(0.65 0.10 68))",
                    color: "oklch(0.18 0.03 20)",
                  }}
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
                className="rounded-xl p-8"
                style={{
                  background: "oklch(1 0 0 / 0.06)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid oklch(0.82 0.09 75 / 0.18)",
                }}
                data-ocid="booking.panel"
              >
                <form
                  onSubmit={handleBooking}
                  className="grid sm:grid-cols-2 gap-5"
                >
                  {/* Name */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="name"
                      className="text-white/90 text-sm font-medium"
                    >
                      Full Name{" "}
                      <span style={{ color: "oklch(0.82 0.09 75)" }}>*</span>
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
                      className="bg-white/8 border-0 border-b border-white/25 rounded-none text-white placeholder:text-white/40 focus:border-b focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors"
                      style={
                        {
                          "--tw-ring-color": "transparent",
                        } as React.CSSProperties
                      }
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="phone"
                      className="text-white/90 text-sm font-medium"
                    >
                      Phone Number{" "}
                      <span style={{ color: "oklch(0.82 0.09 75)" }}>*</span>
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
                      className="bg-white/8 border-0 border-b border-white/25 rounded-none text-white placeholder:text-white/40 focus:border-b focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors"
                      style={
                        {
                          "--tw-ring-color": "transparent",
                        } as React.CSSProperties
                      }
                    />
                  </div>

                  {/* Service */}
                  <div className="space-y-1.5">
                    <Label className="text-white/90 text-sm font-medium">
                      Service{" "}
                      <span style={{ color: "oklch(0.82 0.09 75)" }}>*</span>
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
                        className="bg-white/8 border-0 border-b border-white/25 rounded-none text-white focus:ring-0 focus:ring-offset-0"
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

                  {/* Date */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="date"
                      className="text-white/90 text-sm font-medium"
                    >
                      Preferred Date{" "}
                      <span style={{ color: "oklch(0.82 0.09 75)" }}>*</span>
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, date: e.target.value }))
                      }
                      required
                      data-ocid="booking.input"
                      className="bg-white/8 border-0 border-b border-white/25 rounded-none text-white focus:border-b focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors"
                      style={
                        {
                          "--tw-ring-color": "transparent",
                          colorScheme: "dark",
                        } as React.CSSProperties
                      }
                    />
                  </div>

                  {/* Time */}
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
                      className="bg-white/8 border-0 border-b border-white/25 rounded-none text-white focus:border-b focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors"
                      style={
                        {
                          "--tw-ring-color": "transparent",
                          colorScheme: "dark",
                        } as React.CSSProperties
                      }
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label
                      htmlFor="message"
                      className="text-white/90 text-sm font-medium"
                    >
                      Additional Notes
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="Any special requests or preferences..."
                      rows={3}
                      data-ocid="booking.textarea"
                      className="bg-white/8 border-0 border-b border-white/25 rounded-none text-white placeholder:text-white/40 focus:border-b focus-visible:ring-0 focus-visible:ring-offset-0 resize-none transition-colors"
                      style={
                        {
                          "--tw-ring-color": "transparent",
                        } as React.CSSProperties
                      }
                    />
                  </div>

                  {/* Submit */}
                  <div className="sm:col-span-2">
                    <Button
                      type="submit"
                      disabled={bookMutation.isPending}
                      data-ocid="booking.submit_button"
                      className="w-full h-12 text-base rounded-full font-medium transition-all duration-300 hover:opacity-90 hover:scale-[1.01]"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.82 0.09 75), oklch(0.65 0.10 68))",
                        color: "oklch(0.18 0.03 20)",
                        boxShadow: "0 8px 28px oklch(0.82 0.09 75 / 0.35)",
                      }}
                    >
                      {bookMutation.isPending ? (
                        <span
                          className="flex items-center gap-2"
                          data-ocid="booking.loading_state"
                        >
                          <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                          Booking Your Appointment...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Heart className="w-4 h-4" />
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

      {/* ── VISIT OUR PARLOUR ─────────────────────────────────────────────── */}
      <section
        className="py-16 lg:py-20"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.18 0.05 8), oklch(0.14 0.03 10))",
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Find Us"
            title="Visit Our Parlour"
            tagline="Come experience us in person"
            subtitle="We welcome you at our salon in New Delhi. Drop in or book an appointment in advance."
            light
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            data-ocid="salon.card"
            className="relative overflow-hidden rounded-xl"
            style={{
              background:
                "linear-gradient(145deg, oklch(0.22 0.05 8), oklch(0.14 0.03 10))",
              boxShadow: "0 16px 48px oklch(0.14 0.03 10 / 0.50)",
              border: "1px solid oklch(0.82 0.09 75 / 0.15)",
            }}
          >
            {/* Gold top accent */}
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.65 0.10 68), oklch(0.82 0.09 75), oklch(0.65 0.10 68))",
              }}
            />
            <FloralWatermark
              className="absolute -bottom-4 -right-4 w-44 h-44 pointer-events-none"
              style={{ color: "white", opacity: 0.04 }}
            />
            <div className="relative z-10 p-8 lg:p-10 flex flex-col sm:flex-row gap-8 items-start">
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin
                    className="w-5 h-5 mt-0.5 shrink-0"
                    style={{ color: "oklch(0.82 0.09 75)" }}
                  />
                  <p
                    className="text-sm font-light leading-relaxed"
                    style={{ color: "oklch(0.85 0.06 40)" }}
                  >
                    Nitya Beauty Parlour, Viswakarma Colony,
                    <br />
                    Tughlakabad, New Delhi — 110044
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock
                    className="w-5 h-5 shrink-0"
                    style={{ color: "oklch(0.82 0.09 75)" }}
                  />
                  <p
                    className="text-sm font-light"
                    style={{ color: "oklch(0.85 0.06 40)" }}
                  >
                    Mon – Sun: 9:00 AM – 8:00 PM
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 sm:flex-col">
                <a
                  href="https://maps.google.com/?q=Viswakarma+Colony+Tughlakabad+New+Delhi"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="salon.primary_button"
                  className="flex items-center gap-2 font-medium px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.82 0.09 75), oklch(0.65 0.10 68))",
                    color: "oklch(0.18 0.03 20)",
                    boxShadow: "0 4px 16px oklch(0.82 0.09 75 / 0.35)",
                  }}
                >
                  <MapPin className="w-4 h-4" />
                  Get Directions
                </a>
                <a
                  href="tel:+919693204116"
                  data-ocid="salon.button"
                  className="flex items-center gap-2 font-medium px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:scale-105"
                  style={{
                    background: "transparent",
                    border: "1px solid oklch(0.82 0.09 75 / 0.4)",
                    color: "white",
                  }}
                >
                  <Phone className="w-4 h-4" />
                  Call Us
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer
        ref={sectionRefs.Contact}
        id="contact"
        className="relative overflow-hidden"
        style={{ background: "oklch(0.20 0.05 8)" }}
        data-ocid="contact.section"
      >
        {/* Gold top divider */}
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.82 0.09 75), transparent)",
          }}
        />

        <FloralWatermark
          className="absolute top-10 left-10 w-56 h-56 pointer-events-none"
          style={{ color: "white", opacity: 0.04 }}
        />
        <FloralWatermark
          className="absolute bottom-10 right-10 w-56 h-56 pointer-events-none"
          style={{ color: "white", opacity: 0.04 }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand col */}
            <div className="lg:col-span-1">
              <img
                src="/assets/generated/nitya-logo-transparent.dim_400x400.png"
                alt="Nitya Beauty Parlour"
                className="h-16 w-16 object-cover rounded-full mb-5"
                style={{ border: "2px solid oklch(0.82 0.09 75 / 0.5)" }}
              />
              <p
                className="text-sm leading-relaxed font-light mb-6"
                style={{ color: "oklch(0.75 0.04 30)" }}
              >
                Your trusted beauty partner. Premium services at affordable
                prices. Home visits available!
              </p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.link"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "oklch(1 0 0 / 0.08)",
                    color: "oklch(0.75 0.04 30)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(0.82 0.09 75)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(0.75 0.04 30)";
                  }}
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.link"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "oklch(1 0 0 / 0.08)",
                    color: "oklch(0.75 0.04 30)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(0.82 0.09 75)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(0.75 0.04 30)";
                  }}
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919693204116"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.link"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "oklch(1 0 0 / 0.08)",
                    color: "oklch(0.75 0.04 30)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#25D366";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(0.75 0.04 30)";
                  }}
                >
                  <WaSvg className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4
                className="font-serif font-semibold text-base mb-5 label-caps text-xs"
                style={{ color: "oklch(0.82 0.09 75)" }}
              >
                Quick Links
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link)}
                      data-ocid="contact.link"
                      className="text-sm font-light transition-colors"
                      style={{ color: "oklch(0.70 0.04 30)" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "oklch(0.82 0.09 75)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "oklch(0.70 0.04 30)";
                      }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4
                className="font-serif font-semibold label-caps text-xs mb-5"
                style={{ color: "oklch(0.82 0.09 75)" }}
              >
                Contact Us
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: "oklch(0.82 0.09 75)" }}
                  />
                  <span
                    className="text-sm font-light leading-relaxed"
                    style={{ color: "oklch(0.70 0.04 30)" }}
                  >
                    Nitya Beauty Parlour,
                    <br />
                    Viswakarma Colony, Tughlakabad,
                    <br />
                    Delhi — 110044
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.82 0.09 75)" }}
                  />
                  <a
                    href="tel:+919693204116"
                    data-ocid="contact.link"
                    className="text-sm font-medium transition-colors"
                    style={{ color: "oklch(0.70 0.04 30)" }}
                  >
                    +91 9693204116
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <WaSvg
                    className="w-4 h-4 shrink-0"
                    style={{ color: "#25D366" }}
                  />
                  <a
                    href="https://wa.me/919693204116"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="contact.link"
                    className="text-sm transition-colors"
                    style={{ color: "oklch(0.70 0.04 30)" }}
                  >
                    WhatsApp: 9693204116
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.82 0.09 75)" }}
                  />
                  <a
                    href="mailto:lavtripathi4546@gmail.com"
                    data-ocid="contact.link"
                    className="text-sm transition-colors"
                    style={{ color: "oklch(0.70 0.04 30)" }}
                  >
                    lavtripathi4546@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.82 0.09 75)" }}
                  />
                  <span
                    className="text-sm font-light"
                    style={{ color: "oklch(0.70 0.04 30)" }}
                  >
                    Mon–Sun: 9:00 AM – 8:00 PM
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Home
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.82 0.09 75)" }}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.70 0.04 30)" }}
                  >
                    Home Visit Available
                  </span>
                </li>
              </ul>
            </div>

            {/* Book Now */}
            <div>
              <h4
                className="font-serif font-semibold label-caps text-xs mb-5"
                style={{ color: "oklch(0.82 0.09 75)" }}
              >
                Book Now
              </h4>
              <p
                className="text-sm font-light mb-5"
                style={{ color: "oklch(0.70 0.04 30)" }}
              >
                Call or WhatsApp us for appointments. Home visits available!
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+919693204116"
                  data-ocid="contact.button"
                  className="flex items-center gap-2 justify-center font-medium text-sm rounded-full py-2.5 px-5 transition-all duration-200 hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.35 0.12 8), oklch(0.48 0.10 8))",
                    color: "oklch(0.97 0.025 350)",
                  }}
                >
                  <Phone className="w-4 h-4" />
                  Call: 9693204116
                </a>
                <a
                  href="https://wa.me/919693204116"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.button"
                  className="flex items-center gap-2 justify-center font-medium text-sm rounded-full py-2.5 px-5 transition-all duration-200 hover:scale-105"
                  style={{
                    background: "#25D366",
                    color: "white",
                  }}
                >
                  <WaSvg className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Footer bottom */}
          <div
            className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ borderTop: "1px solid oklch(1 0 0 / 0.08)" }}
          >
            <p
              className="text-xs font-light"
              style={{ color: "oklch(0.52 0.04 30)" }}
            >
              &copy; {new Date().getFullYear()} Nitya Beauty Parlour. All rights
              reserved.
            </p>
            <p
              className="text-xs font-light"
              style={{ color: "oklch(0.45 0.04 30)" }}
            >
              Built with <Heart className="w-3 h-3 inline text-red-400" /> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors"
                style={{ color: "oklch(0.65 0.10 68)" }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
