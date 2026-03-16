import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ChevronDown,
  Clock,
  FlaskConical,
  Headphones,
  Heart,
  Leaf,
  Mail,
  MapPin,
  Minus,
  Phone,
  Pill,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { toast } from "sonner";
import type { Product } from "./backend";
import { useGetProducts, useSubmitContact } from "./hooks/useQueries";

const queryClient = new QueryClient();

interface CartItem extends Product {
  quantity: number;
}

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 1n,
    name: "Paracetamol 500mg",
    description: "Fast-acting pain relief and fever reducer",
    category: "analgesic",
    price: 5.99,
  },
  {
    id: 2n,
    name: "Amoxicillin 250mg",
    description: "Broad-spectrum antibiotic for bacterial infections",
    category: "antibiotic",
    price: 12.99,
  },
  {
    id: 3n,
    name: "Vitamin C 1000mg",
    description: "High-dose immune support with rose hip extract",
    category: "vitamin",
    price: 8.49,
  },
  {
    id: 4n,
    name: "Ibuprofen 400mg",
    description: "Anti-inflammatory for pain and swelling relief",
    category: "analgesic",
    price: 7.99,
  },
  {
    id: 5n,
    name: "Cetirizine 10mg",
    description: "24-hour non-drowsy allergy relief formula",
    category: "antihistamine",
    price: 6.49,
  },
  {
    id: 6n,
    name: "Multivitamin Complex",
    description: "Complete daily nutrition with 23 essential nutrients",
    category: "vitamin",
    price: 15.99,
  },
];

function getCategoryIcon(category: string) {
  switch (category.toLowerCase()) {
    case "antibiotic":
    case "analgesic":
      return <Pill className="w-8 h-8" />;
    case "vitamin":
      return <Leaf className="w-8 h-8" />;
    case "antihistamine":
      return <FlaskConical className="w-8 h-8" />;
    default:
      return <Heart className="w-8 h-8" />;
  }
}

function ProductCard({
  product,
  index,
  onAddToCart,
}: {
  product: Product;
  index: number;
  onAddToCart: (product: Product) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      data-ocid={`products.item.${index + 1}`}
      className="product-card-hover bg-card rounded-3xl overflow-hidden shadow-card border border-border group"
    >
      <div className="relative p-6 pb-0">
        <div className="absolute top-4 right-4">
          <span className="text-xs font-body font-500 text-muted-foreground bg-muted px-2 py-1 rounded-full capitalize">
            {product.category}
          </span>
        </div>
        <div className="h-36 flex items-center justify-center">
          <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
            {getCategoryIcon(product.category)}
          </div>
        </div>
      </div>
      <div className="p-6 pt-4">
        <h3 className="font-display text-lg text-foreground mb-1 leading-tight">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-display text-primary">
            ${product.price.toFixed(2)}
          </span>
          <Button
            type="button"
            data-ocid={`products.add_to_cart.button.${index + 1}`}
            size="sm"
            onClick={() => onAddToCart(product)}
            className="rounded-full bg-primary hover:bg-teal-600 text-primary-foreground font-body gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

function CartSheet({
  cart,
  onRemove,
  onQuantityChange,
  onCheckout,
}: {
  cart: CartItem[];
  onRemove: (id: bigint) => void;
  onQuantityChange: (id: bigint, delta: number) => void;
  onCheckout: () => void;
}) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SheetContent
      className="w-full sm:max-w-md flex flex-col"
      data-ocid="cart.modal"
    >
      <SheetHeader className="pb-4">
        <SheetTitle className="font-display text-2xl flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-primary" />
          Your Cart
          {itemCount > 0 && (
            <Badge className="bg-primary text-primary-foreground font-body text-xs ml-1">
              {itemCount}
            </Badge>
          )}
        </SheetTitle>
      </SheetHeader>

      <ScrollArea className="flex-1 -mx-6 px-6">
        <AnimatePresence mode="popLayout">
          {cart.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                <ShoppingCart className="w-8 h-8 text-primary" />
              </div>
              <p className="font-display text-xl text-foreground mb-1">
                Cart is empty
              </p>
              <p className="text-sm text-muted-foreground font-body">
                Add some medicines to get started
              </p>
            </motion.div>
          ) : (
            <div className="space-y-3 py-2">
              {cart.map((item, index) => (
                <motion.div
                  key={item.id.toString()}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0 }}
                  transition={{ duration: 0.25 }}
                  data-ocid={`cart.item.${index + 1}`}
                  className="flex items-center gap-3 bg-secondary/50 rounded-2xl p-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary shrink-0">
                    {getCategoryIcon(item.category)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-body font-600 text-foreground truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onQuantityChange(item.id, -1)}
                      className="w-6 h-6 rounded-full bg-muted hover:bg-border flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-body font-500">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuantityChange(item.id, 1)}
                      className="w-6 h-6 rounded-full bg-muted hover:bg-border flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    data-ocid={`cart.remove.delete_button.${index + 1}`}
                    onClick={() => onRemove(item.id)}
                    className="w-7 h-7 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </ScrollArea>

      {cart.length > 0 && (
        <div className="pt-4 space-y-3 border-t border-border mt-4">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground font-body text-sm">
              Subtotal ({itemCount} items)
            </span>
            <span className="font-display text-2xl text-foreground">
              ${total.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground font-body text-sm">
              Delivery
            </span>
            <span className="text-sm font-body font-500 text-primary">
              Free
            </span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="font-body font-600 text-foreground">Total</span>
            <span className="font-display text-2xl text-primary">
              ${total.toFixed(2)}
            </span>
          </div>
          <Button
            type="button"
            data-ocid="cart.checkout.button"
            onClick={onCheckout}
            className="w-full rounded-full bg-primary hover:bg-teal-600 text-primary-foreground font-body h-12 text-base"
          >
            Proceed to Checkout
          </Button>
        </div>
      )}
    </SheetContent>
  );
}

function MediCareApp() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: backendProducts, isLoading: productsLoading } =
    useGetProducts();
  const submitContact = useSubmitContact();

  const products =
    backendProducts && backendProducts.length > 0
      ? backendProducts
      : FALLBACK_PRODUCTS;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    toast.success(`${product.name} added to cart`, {
      description: "View your cart to checkout",
    });
  };

  const removeFromCart = (id: bigint) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const changeQuantity = (id: bigint, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleCheckout = () => {
    setCart([]);
    setCartOpen(false);
    toast.success("Order placed successfully!", {
      description: "We'll deliver your medicines within 2 hours.",
    });
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitContact.mutateAsync(contactForm);
      toast.success("Message sent!", {
        description: "We'll get back to you within 24 hours.",
      });
      setContactForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Failed to send message", {
        description: "Please try again or call us directly.",
      });
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Home", id: "home", ocid: "nav.home.link" },
    { label: "Products", id: "products", ocid: "nav.products.link" },
    { label: "Services", id: "services", ocid: "nav.services.link" },
    { label: "Contact", id: "contact", ocid: "nav.contact.link" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-card/95 backdrop-blur-md shadow-[0_1px_0_0_oklch(var(--border))] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <Pill className="w-5 h-5 text-primary-foreground" />
            </div>
            <span
              className={`font-display text-xl transition-colors ${
                scrolled ? "text-foreground" : "text-white"
              }`}
            >
              MediCare Pharmacy
            </span>
          </div>

          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  data-ocid={item.ocid}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-body text-sm font-500 transition-colors hover:text-primary ${
                    scrolled
                      ? "text-foreground"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Sheet open={cartOpen} onOpenChange={setCartOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  data-ocid="nav.cart.button"
                  className={`relative p-2 rounded-full transition-colors ${
                    scrolled
                      ? "hover:bg-secondary text-foreground"
                      : "hover:bg-white/10 text-white"
                  }`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  <AnimatePresence>
                    {cartCount > 0 && (
                      <motion.span
                        key="badge"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground rounded-full text-xs font-body font-700 flex items-center justify-center"
                      >
                        {cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </SheetTrigger>
              <CartSheet
                cart={cart}
                onRemove={removeFromCart}
                onQuantityChange={changeQuantity}
                onCheckout={handleCheckout}
              />
            </Sheet>

            <button
              type="button"
              className={`md:hidden p-2 rounded-full transition-colors ${
                scrolled
                  ? "text-foreground hover:bg-secondary"
                  : "text-white hover:bg-white/10"
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-card border-t border-border"
            >
              <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-ocid={item.ocid}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left px-3 py-2.5 font-body text-sm font-500 text-foreground hover:bg-secondary rounded-xl transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-pharmacy-bg.dim_1920x1080.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 via-teal-800/70 to-teal-700/40" />
          <div className="absolute inset-0 hero-gradient" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-body px-4 py-2 rounded-full mb-6"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Trusted by 50,000+ patients
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-6"
            >
              Your Health,
              <br />
              <span className="italic text-amber-400">Our Priority.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-body text-lg text-white/80 leading-relaxed mb-10 max-w-lg"
            >
              Quality medicines delivered fast, right to your door. Expert
              pharmacists available 24/7 for your peace of mind.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                type="button"
                data-ocid="hero.shop_now.button"
                onClick={() => scrollToSection("products")}
                size="lg"
                className="rounded-full bg-accent hover:bg-amber-600 text-accent-foreground font-body font-600 h-14 px-8 text-base shadow-lg"
              >
                Shop Now
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="rounded-full border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 font-body h-14 px-8 text-base"
              >
                Contact Us
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-14 flex gap-8"
            >
              {[
                { value: "50K+", label: "Happy patients" },
                { value: "2 hrs", label: "Avg. delivery" },
                { value: "99.8%", label: "Genuine products" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs font-body text-white/60 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden md:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-white/5 rounded-4xl blur-2xl" />
              <img
                src="/assets/generated/products-pharmacy.dim_600x400.jpg"
                alt="Quality pharmacy products displayed on marble surface"
                className="relative rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -bottom-5 -left-5 bg-card rounded-2xl shadow-card p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-body font-600 text-foreground text-sm">
                    100% Authentic
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Verified sources
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40"
        >
          <span className="text-xs font-body">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <div className="section-divider mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              Popular Medicines
            </h2>
            <p className="font-body text-muted-foreground max-w-xl text-lg">
              Carefully sourced from certified suppliers. All medicines are
              verified for quality and authenticity.
            </p>
          </motion.div>

          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {["s1", "s2", "s3", "s4", "s5", "s6"].map((key) => (
                <div
                  key={key}
                  className="bg-card rounded-3xl h-64 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id.toString()}
                  product={product}
                  index={index}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <div className="section-divider mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              Why Choose Us
            </h2>
            <p className="font-body text-muted-foreground max-w-xl text-lg">
              We go beyond dispensing medicines — we partner with you in health.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Truck className="w-7 h-7" />,
                title: "Fast Delivery",
                description:
                  "Free doorstep delivery within 2 hours in local areas. Same-day express delivery available nationwide.",
                accent: "bg-teal-100 text-teal-700",
              },
              {
                icon: <ShieldCheck className="w-7 h-7" />,
                title: "Genuine Products",
                description:
                  "100% authentic medicines sourced directly from authorized manufacturers and certified distributors.",
                accent: "bg-amber-100 text-amber-600",
              },
              {
                icon: <Headphones className="w-7 h-7" />,
                title: "24/7 Expert Support",
                description:
                  "Licensed pharmacists available round-the-clock for consultations, dosage advice, and drug interactions.",
                accent: "bg-teal-100 text-teal-700",
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="bg-card rounded-3xl p-8 shadow-card group hover:shadow-card-hover transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${service.accent} group-hover:scale-110 transition-transform duration-300`}
                >
                  {service.icon}
                </div>
                <h3 className="font-display text-2xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 bg-primary rounded-3xl p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: "50,000+", label: "Satisfied Customers" },
              { value: "2,500+", label: "Medicine Varieties" },
              { value: "15+", label: "Years of Service" },
              { value: "4.9★", label: "Customer Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-body text-white/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <div className="section-divider mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              Get In Touch
            </h2>
            <p className="font-body text-muted-foreground max-w-xl text-lg">
              Questions about your prescription? Need a consultation? We're
              always here.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-6 mb-10">
                {[
                  {
                    icon: <MapPin className="w-5 h-5" />,
                    label: "Address",
                    value: "123 Health Street, Medical City, MC 12345",
                  },
                  {
                    icon: <Phone className="w-5 h-5" />,
                    label: "Phone",
                    value: "+1 (555) 123-4567",
                  },
                  {
                    icon: <Mail className="w-5 h-5" />,
                    label: "Email",
                    value: "info@medicarepharmacy.com",
                  },
                  {
                    icon: <Clock className="w-5 h-5" />,
                    label: "Hours",
                    value: "Open 24 hours, 7 days a week",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs font-body font-600 text-muted-foreground uppercase tracking-wide mb-0.5">
                        {item.label}
                      </div>
                      <div className="font-body text-foreground">
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="rounded-3xl overflow-hidden h-64 bg-secondary relative">
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-3">
                      <MapPin className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <p className="font-body font-500 text-foreground">
                      123 Health Street
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Medical City, MC 12345
                    </p>
                  </div>
                </div>
                <svg
                  aria-hidden="true"
                  role="presentation"
                  className="absolute inset-0 w-full h-full opacity-10"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="grid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect
                    width="100%"
                    height="100%"
                    fill="url(#grid)"
                    className="text-primary"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <form
                onSubmit={handleContactSubmit}
                className="bg-card rounded-3xl p-8 shadow-card space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-body font-500 text-foreground mb-2"
                  >
                    Full Name
                  </label>
                  <Input
                    id="contact-name"
                    data-ocid="contact.name.input"
                    placeholder="Dr. Sarah Chen"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, name: e.target.value }))
                    }
                    required
                    className="rounded-xl h-12 border-border focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-body font-500 text-foreground mb-2"
                  >
                    Email Address
                  </label>
                  <Input
                    id="contact-email"
                    data-ocid="contact.email.input"
                    type="email"
                    placeholder="sarah@example.com"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, email: e.target.value }))
                    }
                    required
                    className="rounded-xl h-12 border-border focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-body font-500 text-foreground mb-2"
                  >
                    Phone Number
                  </label>
                  <Input
                    id="contact-phone"
                    data-ocid="contact.phone.input"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={contactForm.phone}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    className="rounded-xl h-12 border-border focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-body font-500 text-foreground mb-2"
                  >
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    data-ocid="contact.message.textarea"
                    placeholder="How can we help you today? Ask about prescriptions, refills, or general health advice..."
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm((f) => ({
                        ...f,
                        message: e.target.value,
                      }))
                    }
                    required
                    rows={5}
                    className="rounded-xl border-border focus:border-primary resize-none"
                  />
                </div>
                <Button
                  data-ocid="contact.submit_button"
                  type="submit"
                  disabled={submitContact.isPending}
                  className="w-full h-12 rounded-full bg-primary hover:bg-teal-600 text-primary-foreground font-body font-600 text-base"
                >
                  {submitContact.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <Pill className="w-5 h-5 text-white" />
                </div>
                <span className="font-display text-xl text-white">
                  MediCare Pharmacy
                </span>
              </div>
              <p className="font-body text-white/60 leading-relaxed max-w-sm">
                Your trusted partner in health and wellness since 2009. Quality
                medicines, expert advice, and compassionate care — every day.
              </p>
              <div className="flex gap-3 mt-6">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <SiFacebook className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <SiInstagram className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="X / Twitter"
                >
                  <SiX className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display text-lg text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {["Home", "Products", "Services", "Contact"].map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="font-body text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg text-white mb-4">Services</h4>
              <ul className="space-y-2">
                {[
                  "Prescription Refills",
                  "Home Delivery",
                  "Health Consultation",
                  "Medicine Reminder",
                ].map((s) => (
                  <li key={s}>
                    <span className="font-body text-white/60 text-sm">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Separator className="bg-white/10 mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm font-body text-white/40">
              © {new Date().getFullYear()} MediCare Pharmacy. All rights
              reserved.
            </p>
            <p className="text-sm font-body text-white/40">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MediCareApp />
    </QueryClientProvider>
  );
}
