import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import AIHologram from "./components/AIHologram";
import AIChatbot from "./components/AIChatbot";
import ProductCard from "./components/ProductCard";
import PriceTrackerChart from "./components/PriceTrackerChart";
import NegotiationDialog from "./components/NegotiationDialog";
import VirtualOutfitAssistant from "./components/VirtualOutfitAssistant";
import ReviewAnalyzer from "./components/ReviewAnalyzer";
import VisualSearch from "./components/VisualSearch";
import LoginPortal from "./components/LoginPortal";
import {
  Sparkles,
  ShoppingBag,
  ShieldAlert,
  TrendingUp,
  Compass,
  BarChart,
  Trash2,
  ChevronRight,
  Activity,
  LogOut,
  Search,
  Heart,
  ArrowLeftRight,
  ShoppingCart,
} from "lucide-react";

const getTechnicalSpecs = (item) => {
  const title = item.title ? item.title.toLowerCase() : "";
  const cat = item.category ? item.category.toLowerCase() : "";
  
  if (title.includes("deco") || title.includes("wifi") || title.includes("router")) {
    return {
      dimensions: "105 x 105 x 169 mm",
      power: "12V / 2.5A Wired DC Power Adapter",
      wireless: "Wi-Fi 6E Tri-Band (2.4GHz, 5GHz, 6GHz)",
      integration: "App Control, Google Home, Amazon Alexa",
      durability: "Flame-Retardant Polymer Frame",
      highlight: "Tri-Band gigabit backhaul up to 5400 Mbps"
    };
  }
  if (title.includes("chair") || title.includes("gaming chair")) {
    return {
      dimensions: "850 x 720 x 1350 mm max",
      power: "Unpowered (Highly Adjustable Gas Lift)",
      wireless: "N/A (Ergonomic Offline Kinetic)",
      integration: "Magnetic memory foam head pillow tracking",
      durability: "Steel frame, ADC12 aluminum base, heavy duty pneumatic class 4",
      highlight: "Ergonomic 4-Way dynamic spine posture support"
    };
  }
  if (title.includes("rose water") || title.includes("ayurveda") || cat.includes("beauty")) {
    return {
      dimensions: "50 x 50 x 185 mm (200ml Bottle)",
      power: "Manual Mist Spray Atomizer",
      wireless: "N/A (Aromatic Wellness Mist)",
      integration: "Ph-balancing micro hydration skin integration",
      durability: "Gold-embellished protective glass bottle container",
      highlight: "Kannauj steam-distilled pure organic rose essence"
    };
  }
  if (title.includes("doorbell") || title.includes("ring")) {
    return {
      dimensions: "119 x 62 x 28 mm",
      power: "Hardwired (16-24 VAC Transformer Required)",
      wireless: "2.4 GHz & 5 GHz Dual-Band Wi-Fi",
      integration: "Ring App, Alexa, Echo Smart Display integration",
      durability: "Weather-resistant IPX5 heavy duty shield",
      highlight: "Real-time Live View 1080p camera with active grid motion zones"
    };
  }
  if (title.includes("hue") || title.includes("bulbs") || title.includes("light")) {
    return {
      dimensions: "62 x 62 x 110 mm per bulb",
      power: "9W E27 socket, 100-240V AC power",
      wireless: "Zigbee & Bluetooth Smart Mesh protocol",
      integration: "Apple HomeKit, Google Home, Amazon Alexa, Philips Bridge",
      durability: "25k operating hours certified durability rating",
      highlight: "Dual color white/color gamut (16+ million colors) customizable"
    };
  }
  if (title.includes("fitbit") || title.includes("charge")) {
    return {
      dimensions: "38.7 x 18.6 x 11.7 mm OLED tracker",
      power: "Magnetic Fast USB charger, up to 7 days standby runtime",
      wireless: "Bluetooth 5.2, integrated GPS, GLONASS",
      integration: "Fitbit Dashboard App, Google Maps, YouTube Music, Google Wallet",
      durability: "Waterproof up to 50 meters (5 ATM) screen resistance",
      highlight: "Heart rate monitor, PPG ECG, blood oxygen, EDA skin wellness"
    };
  }
  if (title.includes("sports bag") || title.includes("defender") || title.includes("bag")) {
    return {
      dimensions: "612 x 330 x 310 mm (Medium size)",
      power: "No Power System (Offline Storage Chassis)",
      wireless: "N/A (FreshPAK Breathable lining mesh)",
      integration: "Ergonomic padded dual posture shoulder strap system",
      durability: "Water-resistant 600D high-density TPU coated bottom shell",
      highlight: "Spacious individual shoe cavity and wet-gear partition"
    };
  }
  if (title.includes("massager") || title.includes("theragun") || title.includes("percussion")) {
    return {
      dimensions: "140 x 110 x 40 mm ultra portable",
      power: "Rechargeable internal Lithium battery: 150 min runtime (USB-C)",
      wireless: "Bluetooth Wellness App Connection",
      integration: "Therabody App guided personalized pressure routines",
      durability: "QuietForce engine shielding, heavy impact resistant polycarbonate",
      highlight: "High torque motor with brushless active speed control (1750-2400 PPM)"
    };
  }
  
  return {
    dimensions: "Standard dimensions",
    power: "Standard direct power",
    wireless: "Standard wireless connectivity",
    integration: "Smart app integration ready",
    durability: "Standard high durability",
    highlight: "Sleek tactical product parameters"
  };
};

export default function App() {
  // Page Tab state
  const [activeTab, setActiveTab] = useState("landing");
  const [products, setProducts] = useState([]);
  const [isCatalogLoading, setIsCatalogLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailImageOverride, setDetailImageOverride] = useState(null);

  // Comparison module trackers
  const [compareList, setCompareList] = useState(() => {
    try {
      const saved = localStorage.getItem("nexus_comparison_grid");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("nexus_comparison_grid", JSON.stringify(compareList));
  }, [compareList]);

  const toggleCompare = (product) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        if (prev.length >= 8) {
          alert(
            "Maximum 8 products can be loaded in the diagnostic compare bay concurrently.",
          );
          return prev;
        }
        return [...prev, product];
      }
    });
  };

  const handleAddCompareProducts = (newProducts) => {
    setCompareList((prev) => {
      const uniqueNew = newProducts.filter(
        (np) => !prev.some((p) => p.id === np.id),
      );
      const combined = [...prev, ...uniqueNew];
      if (combined.length > 8) {
        return combined.slice(0, 8);
      }
      return combined;
    });
    setActiveTab("comparison");
  };

  useEffect(() => {
    setDetailImageOverride(null);
  }, [selectedProduct]);
  // User Login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // User Profile
  const [profile, setProfile] = useState({
    name: "Runner_X9",
    email: "srirohitadnose@gmail.com",
    loyaltyTier: "Omni-Class Elite",
    preferredCategories: ["Electronics", "Gaming"],
    mood: "aggressive cybernetic focus",
    priceAlerts: [],
  });

  // Payment states for direct gateway and cash on delivery
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [selectedBank, setSelectedBank] = useState("HDFC Bank");

  // Filters State
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [moodTerm, setMoodTerm] = useState("");
  const [priceRange, setPriceRange] = useState(250000);
  const [ecoFilter, setEcoFilter] = useState(40);
  const [toggleTrendingOnly, setToggleTrendingOnly] = useState(false);
  const [toggleNegotiableOnly, setToggleNegotiableOnly] = useState(false);

  // Interface toggles & logs
  const [activeNegotiationProduct, setActiveNegotiationProduct] =
    useState(null);
  const [isVisualSearchOpen, setIsVisualSearchOpen] = useState(false);
  const [activeHologramMessage, setActiveHologramMessage] = useState(
    "Online. Welcome to NEXUS.",
  );
  const [activeHologramStatus, setActiveHologramStatus] = useState("idle");
  const [notification, setNotification] = useState(null);
  const [customSellerLogs, setCustomSellerLogs] = useState([
    "Negotiation thread active for prod-elec-4 - User loyalty premium weight injected.",
    "Shipment lock registered - Drone cargo Alpha dispatched to Metronode Sector 9.",
    "System matrix integrity normal. Database indexing synchronized with 160 products.",
  ]);

  // Admin Custom Product Grid creation form
  const [newProductTitle, setNewProductTitle] = useState("");
  const [newProductCategory, setNewProductCategory] = useState("Electronics");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [newProductDescription, setNewProductDescription] = useState("");

  const canvasRef = useRef(null);

  // Fetch initial catalog from the server-side procedural database
  useEffect(() => {
    const loadCatalog = async () => {
      setIsCatalogLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (activeCategory !== "All")
          queryParams.append("category", activeCategory);
        if (searchTerm) queryParams.append("search", searchTerm);
        if (moodTerm) queryParams.append("mood", moodTerm);
        if (toggleTrendingOnly) queryParams.append("isTrending", "true");
        if (toggleNegotiableOnly) queryParams.append("negotiable", "true");

        // Force max price
        queryParams.append("maxPrice", priceRange.toString());

        const res = await fetch(`/api/products?${queryParams.toString()}`);
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error(
          "Grid directory fetch failed. Launching contingency values...",
          err,
        );
      } finally {
        setIsCatalogLoading(false);
      }
    };

    loadCatalog();
  }, [
    activeCategory,
    searchTerm,
    moodTerm,
    priceRange,
    toggleTrendingOnly,
    toggleNegotiableOnly,
  ]);

  // Restore cart and wishlist from client-side dynamic caches
  useEffect(() => {
    const cachedCart = localStorage.getItem("nexus_cart");
    const cachedWishlist = localStorage.getItem("nexus_wishlist");
    const cachedProfile = localStorage.getItem("nexus_profile");
    const cachedLogin = localStorage.getItem("nexus_logged_in");
    if (cachedCart) setCart(JSON.parse(cachedCart));
    if (cachedWishlist) setWishlist(JSON.parse(cachedWishlist));
    if (cachedProfile) setProfile(JSON.parse(cachedProfile));
    if (cachedLogin === "true") setIsLoggedIn(true);

    const cachedOrders = localStorage.getItem("nexus_orders");
    if (cachedOrders) {
      setOrders(JSON.parse(cachedOrders));
    } else {
      setOrders([]);
      localStorage.setItem("nexus_orders", JSON.stringify([]));
    }
  }, []);

  // Sync caches
  const syncCartCache = (newCart) => {
    setCart(newCart);
    localStorage.setItem("nexus_cart", JSON.stringify(newCart));
  };

  const syncWishlistCache = (newWish) => {
    setWishlist(newWish);
    localStorage.setItem("nexus_wishlist", JSON.stringify(newWish));
  };

  const syncOrdersCache = (newOrders) => {
    setOrders(newOrders);
    localStorage.setItem("nexus_orders", JSON.stringify(newOrders));
  };

  // Launch notification toast
  const triggerNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleLoginSuccess = (userProfile) => {
    setProfile(userProfile);
    setIsLoggedIn(true);
    localStorage.setItem("nexus_profile", JSON.stringify(userProfile));
    localStorage.setItem("nexus_logged_in", "true");
    triggerNotification(`Identity linked: Welcome back, ${userProfile.name}!`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("nexus_profile");
    localStorage.setItem("nexus_logged_in", "false");
    setActiveTab("landing");
    triggerNotification(
      "Ledger link disconnected safely. Have a secure flight.",
    );
  };

  // Canvas automated sub-orbital logistics simulation launcher
  useEffect(() => {
    if (activeTab === "dashboard" && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (!ctx) return;
      let frame = 0;
      let droneX = 50;
      let droneY = 150;

      const renderDronesAndLogistics = () => {
        ctx.clearRect(0, 0, 480, 240);
        // Draw cyberpunk neon grid network lines
        ctx.strokeStyle = "rgba(0, 240, 255, 0.08)";
        ctx.lineWidth = 1;
        for (let x = 0; x < 480; x += 30) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, 240);
          ctx.stroke();
        }
        for (let y = 0; y < 240; y += 30) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(480, y);
          ctx.stroke();
        }

        // Draw sectors
        ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
        ctx.font = "8px monospace";
        ctx.fillText("SECTOR 09 - SUBORDINATE METRO GRID", 15, 20);
        ctx.fillText("LOGISTICS ALTITUDE: 15,000 FT", 15, 32);

        // Drone Vector Path simulation
        ctx.strokeStyle = "rgba(189, 0, 255, 0.4)";
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(50, 150);
        ctx.lineTo(240, 60);
        ctx.lineTo(430, 200);
        ctx.stroke();
        ctx.setLineDash([]);

        // Landing Zone ring
        ctx.strokeStyle = "#39ff14";
        ctx.fillStyle = "rgba(57, 255, 20, 0.05)";
        ctx.beginPath();
        ctx.arc(430, 200, 15 + Math.sin(frame * 0.1) * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#39ff14";
        ctx.fillText("LAND_ZONE ALPHA [DISPATCH LOCK]", 345, 222);

        // Simulated Drone avatar
        droneX = 50 + (frame % 380);
        // compute height profile equation
        if (frame % 380 < 190) {
          droneY = 150 - ((frame % 380) / 190) * 90;
        } else {
          droneY = 60 + (((frame % 380) - 190) / 190) * 140;
        }

        ctx.fillStyle = "#00f0ff";
        ctx.beginPath();
        ctx.arc(droneX, droneY, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(droneX - 10, droneY);
        ctx.lineTo(droneX + 10, droneY);
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 9px monospace";
        ctx.fillText(
          `DRONE-ALPHA (${Math.round((droneX / 480) * 100)}%)`,
          droneX - 25,
          droneY - 12,
        );

        frame++;
        requestAnimationFrame(renderDronesAndLogistics);
      };

      const handler = requestAnimationFrame(renderDronesAndLogistics);
      return () => cancelAnimationFrame(handler);
    }
  }, [activeTab]);

  // Cart operations
  const handleAddToCart = (product, negotiatedPrice) => {
    const existing = cart.find((item) => item.product.id === product.id);
    if (existing) {
      triggerNotification(
        `Increased quantity for "${product.title}" in secure checkout queue.`,
      );
    } else {
      const priceToUse = negotiatedPrice || product.price;
      const newCart = [
        ...cart,
        {
          product: { ...product, price: priceToUse },
          quantity: 1,
          negotiatedPrice,
        },
      ];
      syncCartCache(newCart);
      triggerNotification(`"${product.title}" added to secure quantum cart.`);
    }
  };

  const handleRemoveFromCart = (productId) => {
    const newCart = cart.filter((item) => item.product.id !== productId);
    syncCartCache(newCart);
    triggerNotification("Removed item from cart ledger.");
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some((w) => w.id === product.id);
    if (exists) {
      syncWishlistCache(wishlist.filter((w) => w.id !== product.id));
      triggerNotification("Removed from telemetry watchlist.");
    } else {
      syncWishlistCache([...wishlist, product]);
      triggerNotification(`Wishlisted "${product.title}" monitoring active.`);
    }
  };

  // Launch direct Negotiation Dialog
  const handleNegotiateTrigger = (product) => {
    setActiveNegotiationProduct(product);
  };

  // Lock dynamically negotiated bargain deal
  const handleBargainAgreement = (product, agreedPrice) => {
    // Add negotiated item directly into the active cart
    handleAddToCart(product, agreedPrice);
    triggerNotification(
      `Bargain contract sealed at ₹${agreedPrice.toLocaleString("en-IN")}! Locked inside shopping queue.`,
    );
    // Add transaction logs
    const logStr = `Bargain sealed: ${product.title} price compromised at ₹${agreedPrice.toLocaleString("en-IN")} (Originally ₹${product.price.toLocaleString("en-IN")}).`;
    setCustomSellerLogs((prev) => [logStr, ...prev]);
  };

  // Trigger search term dynamically
  const handleNavbarSearch = (term) => {
    setSearchTerm(term);
    setActiveCategory("All");
    setActiveTab("products");
    setActiveHologramMessage(
      `Scanning database for semantic search query: "${term}"`,
    );
  };

  // Trigger Mood-Based Shop Finder
  const handleMoodAnalysis = (e) => {
    e.preventDefault();
    if (!moodTerm.trim()) return;
    setActiveHologramStatus("computing");
    setActiveHologramMessage(
      "Recalibrating store grids according to sensory mood prompt...",
    );
    setTimeout(() => {
      setActiveHologramStatus("speaking");
      setActiveCategory("All");
      setActiveTab("products");
      triggerNotification(
        `Grid filtered according to parsed mood: "${moodTerm}"`,
      );
    }, 1500);
  };

  // Smart Cart recommendation replacement solver
  const handleSmartReplacement = (removeId, replaceProduct) => {
    const updatedCart = cart.filter((item) => item.product.id !== removeId);
    updatedCart.push({ product: replaceProduct, quantity: 1 });
    syncCartCache(updatedCart);
    triggerNotification(
      `Smart replaced with higher efficiency "${replaceProduct.title}". Saved carbon margins!`,
    );
  };

  // Simulated purchase action
  const handleCompletePurchase = () => {
    const total = cart.reduce(
      (acc, c) => acc + c.product.price * c.quantity,
      0,
    );
    if (cart.length === 0) {
      alert("WARNING: Secure checkout queue is currently empty.");
      return;
    }

    if (paymentMethod === "card") {
      if (!cardNumber || !cardHolder) {
        alert(
          "WARNING: Direct gateway requires valid card number and holder designation.",
        );
        return;
      }
    } else if (paymentMethod === "upi") {
      if (!upiId) {
        alert(
          "WARNING: Digital UPI mapping requires a valid address (e.g. user@upi).",
        );
        return;
      }
    }

    // Direct gateway logic simulation
    let paymentSuccessMsg = "";
    let displayMethod = "";
    if (paymentMethod === "card") {
      displayMethod = `Card ending in ${cardNumber.slice(-4) || "4321"}`;
      paymentSuccessMsg = `Payment of ₹${total.toLocaleString("en-IN")} approved via ${displayMethod}!`;
    } else if (paymentMethod === "upi") {
      displayMethod = `UPI ID: ${upiId}`;
      paymentSuccessMsg = `Payment of ₹${total.toLocaleString("en-IN")} confirmed via ${displayMethod}!`;
    } else if (paymentMethod === "net_banking") {
      displayMethod = `Net Banking via ${selectedBank}`;
      paymentSuccessMsg = `Direct Net Banking transfer of ₹${total.toLocaleString("en-IN")} approved from ${displayMethod}!`;
    } else {
      displayMethod = "Cash on Delivery (COD)";
      paymentSuccessMsg = `Cash on Delivery (COD) registered for ₹${total.toLocaleString("en-IN")}! Prepare physical currency on arrival.`;
    }

    const randNum = Math.floor(Math.random() * 90000) + 10000;
    const randTrk = Math.floor(Math.random() * 9000) + 1000;
    
    const newOrder = {
      id: `NEX-ORD-${randNum}`,
      timestamp: new Date().toISOString(),
      items: [...cart],
      totalAmount: total,
      paymentMethod: displayMethod,
      trackingCode: `TRK-DRN-${randTrk}-N`,
      status: "Ordered",
      statusUpdatedTime: new Date().toISOString()
    };

    syncOrdersCache([newOrder, ...orders]);
    syncCartCache([]);
    triggerNotification(`Transaction verified! ${paymentSuccessMsg}`);
    setActiveTab("orders");
    setActiveHologramMessage(
      `Cargo lock sealed for Order ${newOrder.id}. Check the My Orders tab for live tracking.`
    );
  };

  const handleAdminAddProduct = (e) => {
    e.preventDefault();
    if (!newProductTitle || !newProductPrice) return;

    const basePrice = Number(newProductPrice);
    const mockNew = {
      id: `prod-admin-${Date.now().toString().substring(7)}`,
      title: newProductTitle,
      brand: "Admin Elite custom",
      category: newProductCategory,
      description:
        newProductDescription ||
        "Custom administrative sci-fi apparatus built via live panel coordinates.",
      aiSummary: "Dynamically spawned admin hardware utility.",
      prevPrice: Math.round(basePrice * 1.2),
      price: basePrice,
      bestHistoricPrice: Math.round(basePrice * 0.7),
      futurePrice: Math.round(basePrice * 0.95),
      stock: 45,
      rating: 5.0,
      reviews: [],
      negotiable: true,
      tags: ["custom", "admin", newProductCategory.toLowerCase()],
      trendingScore: 92,
      ecoScore: 95,
      imageUrl:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80",
      priceHistory: [
        { date: "May", price: basePrice, competitorPrice: basePrice },
      ],
      deliveryEstimate: "2 mins via Special Admin Drone",
      recommendsWith: [],
      sustainabilityReport: "Administrative zero emission override matrix.",
      financialInsights: {
        emiOptions: "None",
        weeklyCost: basePrice / 52,
        budgetImpact: "high",
      },
    };

    setProducts([mockNew, ...products]);
    setNewProductTitle("");
    setNewProductPrice("");
    setNewProductDescription("");
    triggerNotification(
      `Administratively compiled listing "${newProductTitle}" added!`,
    );
  };

  return (
    <div
      className="min-h-screen bg-cyber-dark text-slate-100 flex flex-col relative overflow-hidden"
      id="nexus-application-root"
    >
      {/* Frosted Glass Mesh Gradient Background Elements */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-cyan-900/20 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed top-[200px] right-[100px] w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* 1. Global Scanline & Cyber Grid Background */}
      <div className="fixed inset-0 cyber-grid-bg opacity-15 pointer-events-none z-0"></div>

      {/* 2. Global Toast notification alerts */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, x: 200, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 200, scale: 0.9 }}
            className="fixed top-20 right-6 z-50 p-4 border border-neon-blue/30 rounded-xl cyber-glass-glow-blue max-w-sm flex items-start gap-3"
          >
            <div className="p-1.5 rounded-lg bg-neon-blue/20 text-neon-blue shrink-0">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-xs tracking-wider text-slate-100">
                SYSTEM NOTIFICATION
              </h4>
              <p className="font-mono text-[10px] text-slate-300 mt-0.5 leading-relaxed">
                {notification}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoggedIn ? (
        <div className="flex-1 flex items-center justify-center p-4">
          <LoginPortal onLoginSuccess={handleLoginSuccess} />
        </div>
      ) : (
        <>
          {/* 3. Global Sticky Navigation Header */}
          <Navbar
            activeTab={activeTab}
            onTabChange={(tab) => {
              setActiveTab(tab);
              if (tab === "products") {
                setActiveCategory("All");
              }
            }}
            cartCount={cart.reduce((s, c) => s + c.quantity, 0)}
            wishlistCount={wishlist.length}
            compareCount={compareList.length}
            onSearchSubmit={handleNavbarSearch}
            onVoiceSearchActive={(active) => {
              setActiveHologramStatus(active ? "listening" : "idle");
              setActiveHologramMessage(
                active
                  ? "Awaiting spoken search input patterns..."
                  : "Standby online.",
              );
            }}
            isLoggedIn={isLoggedIn}
            onLogout={handleLogout}
          />

          {/* 4. MAIN INTERACTIVE SWITCHBOARD BODY */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 z-10 relative">
            <AnimatePresence mode="wait">
              {/* LANDING SCREEN TAB */}
              {activeTab === "landing" && (
                <motion.div
                  key="landing"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-12"
                >
                  {/* Hero Banner Grid block */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
                    <div className="lg:col-span-7 space-y-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-full">
                        <Sparkles className="w-3.5 h-3.5 text-fuchsia-400 animate-pulse" />
                        <span className="font-mono text-[9px] text-fuchsia-400 tracking-widest uppercase font-bold">
                          QUANTUM CORE V.1.09
                        </span>
                      </div>

                      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-none">
                        Next-Generation <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-[#d946ef]">
                          A.I. Trading Grids
                        </span>
                      </h1>

                      <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
                        Welcome to the year 2026. Trade hardware accessories,
                        bio-sync nodes, carbon-offset fashion apparel, and cyber
                        vehicular elements directly with dynamic AI
                        counter-offer algorithms.
                      </p>

                      {/* Search bar row */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleNavbarSearch(searchTerm);
                        }}
                        className="p-3 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col sm:flex-row gap-3 max-w-lg shadow-lg"
                      >
                        <div className="flex-1 relative flex items-center">
                          <Search className="w-4 h-4 text-cyan-400 ml-3" />
                          <input
                            type="text"
                            placeholder="Search standard and custom specifications..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-transparent border-0 outline-none text-xs text-slate-200 placeholder-slate-500 pl-2.5 py-2"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-5 py-2.5 bg-gradient-to-tr from-cyan-500 to-cyan-600 text-white font-mono text-xs font-bold rounded-xl cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:scale-103 duration-300"
                        >
                          SEARCH MATRIX
                        </button>
                      </form>
                    </div>

                    {/* Central Interactive Hologram console */}
                    <div className="lg:col-span-5 flex justify-center">
                      <div className="p-6 rounded-[32px] bg-white/5 backdrop-blur-xl border border-white/10 relative shadow-2xl">
                        {/* Background concentric glowing circular effects */}
                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-44 w-44 mx-auto rounded-full bg-neon-blue/10 blur-xl pointer-events-none"></div>

                        <AIHologram
                          status={activeHologramStatus}
                          message={activeHologramMessage}
                          onClick={() => {
                            setActiveHologramStatus(
                              activeHologramStatus === "idle"
                                ? "computing"
                                : "idle",
                            );
                            setActiveHologramMessage(
                              activeHologramStatus === "idle"
                                ? "Calculating database core matrices..."
                                : "Standby.",
                            );
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* 8 Categories Bento Box grid selector */}
                  <div className="space-y-6">
                    <div className="flex flex-col md:flex-row justify-between items-baseline gap-2">
                      <div>
                        <h3 className="font-display font-medium text-lg text-slate-100 uppercase tracking-widest text-glow-blue">
                          HOLOGRAPHIC CHANNELS LIST
                        </h3>
                        <p className="font-mono text-[9px] text-slate-500 uppercase tracking-wider mt-0.5">
                          Filter entire catalog with neon matrices
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
                      {[
                        "Electronics",
                        "Fashion",
                        "Gaming",
                        "Smart Home",
                        "Fitness",
                        "Books",
                        "Beauty",
                      ].map((category, idx) => {
                        const colors = [
                          "border-neon-blue text-neon-blue hover:bg-neon-blue/5",
                          "border-neon-purple text-neon-purple hover:bg-neon-purple/5",
                          "border-neon-pink text-neon-pink hover:bg-neon-pink/5",
                          "border-neon-green text-neon-green hover:bg-neon-green/5",
                          "border-neon-yellow text-neon-yellow hover:bg-neon-yellow/5",
                          "border-neon-blue text-neon-blue hover:bg-neon-blue/5",
                          "border-neon-purple text-neon-purple hover:bg-neon-purple/5",
                          "border-neon-pink text-neon-pink hover:bg-neon-pink/5",
                        ];
                        return (
                          <button
                            key={category}
                            onClick={() => {
                              setActiveCategory(category);
                              setActiveTab("products");
                            }}
                            className={`p-4 rounded-xl border-2 cyber-glass cursor-pointer text-center font-display font-bold text-xs tracking-wider transition-all duration-300 hover:scale-105 select-none ${colors[idx % colors.length]}`}
                          >
                            <span className="block mt-1 uppercase text-[10px]">
                              {category}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Curated Hot/Trending products selector */}
                  <div className="space-y-6">
                    <div className="flex justify-between items-baseline">
                      <div>
                        <h3 className="font-display font-medium text-lg text-slate-100 uppercase tracking-widest text-glow-pink">
                          HIGH RESONANCE MATRIX OFFERS
                        </h3>
                        <p className="font-mono text-[9px] text-slate-500 uppercase tracking-wider mt-0.5">
                          Top trending items dynamically computed
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setToggleTrendingOnly(true);
                          setActiveTab("products");
                        }}
                        className="text-xs font-mono text-neon-blue hover:underline cursor-pointer flex items-center gap-1.5"
                      >
                        DEPLOY ALL GRID LOGS{" "}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {isCatalogLoading ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((idx) => (
                          <div
                            key={idx}
                            className="h-96 rounded-2xl border border-white/5 bg-slate-900/35 animate-pulse"
                          ></div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.slice(0, 4).map((p) => (
                          <ProductCard
                            key={p.id}
                            product={p}
                            onSelect={(prod) => {
                              setSelectedProduct(prod);
                              setActiveTab("detail");
                            }}
                            onAddToCart={(prod) => handleAddToCart(prod)}
                            onNegotiate={(prod) => handleNegotiateTrigger(prod)}
                            isWishlisted={wishlist.some((w) => w.id === p.id)}
                            onToggleWishlist={(prod) => toggleWishlist(prod)}
                            isCompared={compareList.some(
                              (comp) => comp.id === p.id,
                            )}
                            onToggleCompare={toggleCompare}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* PRODUCT LISTING PAGE TAB */}
              {activeTab === "products" && (
                <motion.div
                  key="products"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 pt-4"
                >
                  {/* Category horizontal tag selector page header */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/5">
                    <div>
                      <h2 className="font-display font-bold text-2xl text-white tracking-wide uppercase">
                        Core Listing Registry [{activeCategory}]
                      </h2>
                      <p className="font-mono text-[9px] text-slate-400 mt-1 max-w-xl">
                        Filtering the matrix database coordinates. Secure
                        blockchain smart check active across all listed
                        components.
                      </p>
                    </div>

                    {/* Direct Visual Search triggering button */}
                    <button
                      onClick={() => setIsVisualSearchOpen(!isVisualSearchOpen)}
                      className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-neon-blue/15 hover:bg-neon-blue/35 border border-neon-blue/50 text-neon-blue cursor-pointer transition-all flex items-center gap-2"
                    >
                      📸 AI SENSORY ANALYSIS
                    </button>
                  </div>

                  {/* Dynamic inline Visual Image upload analyzer panel */}
                  <AnimatePresence>
                    {isVisualSearchOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <VisualSearch
                          products={products}
                          onProductSelect={(prod) => {
                            setSelectedProduct(prod);
                            setActiveTab("detail");
                          }}
                          onClose={() => setIsVisualSearchOpen(false)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Grid categorizer tabs row */}
                  <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 border-b border-white/5 scrollbar-thin">
                    {[
                      "All",
                      "Electronics",
                      "Fashion",
                      "Gaming",
                      "Smart Home",
                      "Fitness",
                      "Books",
                      "Beauty",
                    ].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-xs font-display font-bold tracking-wider cursor-pointer transition-all shrink-0 border ${activeCategory === cat ? "border-neon-blue text-neon-blue bg-neon-blue/5 shadow-[0_0_10px_rgba(0,240,255,0.1)]" : "border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/5"}`}
                      >
                        {cat.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  {/* Core catalog layout: Left parameters sidebar filter & Right products list */}
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Advanced search modifiers sidebar */}
                    <div className="p-5 rounded-2xl cyber-glass border border-white/10 h-fit space-y-6">
                      <div className="flex items-center gap-1.5 pb-3 border-b border-white/5 text-neon-blue font-bold font-mono text-xs">
                        <Sparkles className="w-4 h-4" /> DIRECTIVES
                        FILTER_COGNITIV
                      </div>

                      {/* Filter range slider */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex justify-between">
                          <span>Maximum Retail Price:</span>
                          <span className="text-neon-blue font-bold">
                            ₹{priceRange.toLocaleString("en-IN")}
                          </span>
                        </label>
                        <input
                          type="range"
                          min={500}
                          max={250000}
                          step={1000}
                          value={priceRange}
                          onChange={(e) =>
                            setPriceRange(Number(e.target.value))
                          }
                          className="w-full accent-neon-blue cursor-pointer h-1 bg-slate-900 rounded-lg appearance-none"
                        />
                      </div>

                      {/* Eco score selector */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex justify-between">
                          <span>Minimum Sustainability:</span>
                          <span className="text-neon-green font-bold">
                            {ecoFilter}%
                          </span>
                        </label>
                        <input
                          type="range"
                          min={40}
                          max={95}
                          step={5}
                          value={ecoFilter}
                          onChange={(e) => setEcoFilter(Number(e.target.value))}
                          className="w-full accent-neon-green cursor-pointer h-1 bg-slate-900 rounded-lg appearance-none"
                        />
                      </div>

                      {/* Checkbox triggers */}
                      <div className="space-y-3 font-mono text-xs text-slate-300 pt-2 border-t border-white/5">
                        <label className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={toggleTrendingOnly}
                            onChange={(e) =>
                              setToggleTrendingOnly(e.target.checked)
                            }
                            className="w-4 h-4 bg-slate-950 accent-neon-pink rounded border-white/15"
                          />

                          <span>Is Trending Core Only</span>
                        </label>

                        <label className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={toggleNegotiableOnly}
                            onChange={(e) =>
                              setToggleNegotiableOnly(e.target.checked)
                            }
                            className="w-4 h-4 bg-slate-950 accent-neon-green rounded border-white/15"
                          />

                          <span>Is Negotiable Only</span>
                        </label>
                      </div>

                      <button
                        onClick={() => {
                          setPriceRange(250000);
                          setEcoFilter(40);
                          setToggleTrendingOnly(false);
                          setToggleNegotiableOnly(false);
                          setSearchTerm("");
                          setMoodTerm("");
                        }}
                        className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-[10px] font-mono hover:text-white transition-all text-slate-400 border border-white/5 rounded-xl cursor-pointer"
                      >
                        ❌ CLEAR BLOCK DATA FLOODS
                      </button>
                    </div>

                    {/* Right grid listings layout */}
                    <div className="lg:col-span-3">
                      {isCatalogLoading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                          {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div
                              key={i}
                              className="h-96 rounded-2xl bg-slate-900/30 animate-pulse border border-white/5"
                            ></div>
                          ))}
                        </div>
                      ) : products.length === 0 ? (
                        <div className="text-center py-20 bg-slate-950/60 p-8 rounded-2xl border border-white/5 text-slate-400 font-mono">
                          <ShieldAlert className="w-12 h-12 mx-auto text-slate-600 mb-3 animate-bounce" />
                          <p className="text-sm font-bold text-slate-300 mb-1">
                            NO CERTIFIED LISTINGS FOUND
                          </p>
                          <p className="text-xs">
                            Adjust your pricing scale filters or clear the
                            active searching parameters.
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                          {products.map((p) => (
                            <ProductCard
                              key={p.id}
                              product={p}
                              onSelect={(prod) => {
                                setSelectedProduct(prod);
                                setActiveTab("detail");
                              }}
                              onAddToCart={(prod) => handleAddToCart(prod)}
                              onNegotiate={(prod) =>
                                handleNegotiateTrigger(prod)
                              }
                              isWishlisted={wishlist.some((w) => w.id === p.id)}
                              onToggleWishlist={(prod) => toggleWishlist(prod)}
                              isCompared={compareList.some(
                                (comp) => comp.id === p.id,
                              )}
                              onToggleCompare={toggleCompare}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PRODUCT DETAILED VIEW TAB */}
              {activeTab === "detail" && selectedProduct && (
                <motion.div
                  key="detail"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8 pt-4"
                >
                  {/* Breadcrumb row navigator */}
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <button
                      onClick={() => {
                        setActiveTab("products");
                        setActiveCategory(selectedProduct.category);
                      }}
                      className="font-mono text-xs text-neon-blue hover:underline cursor-pointer flex items-center gap-1"
                    >
                      ◀ BACK TO SPEC REGISTRY
                    </button>
                    <div className="font-mono text-[9px] bg-slate-950 px-3 py-1 rounded text-slate-500 uppercase tracking-widest">
                      LISTED_INDEXID_NODE: {selectedProduct.id}
                    </div>
                  </div>

                  {/* Granular layout: Left image, Center specifications, Right charts & analyzers */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* 1. Left image details */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="rounded-2xl overflow-hidden bg-slate-950 border border-white/5 p-4 flex flex-col items-center justify-center gap-4">
                        <img
                          src={detailImageOverride || selectedProduct.imageUrl}
                          alt={selectedProduct.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto max-h-[400px] object-cover rounded-xl transition-all duration-300"
                        />

                        {/* Image gallery thumbnails list */}
                        {selectedProduct.images &&
                          selectedProduct.images.length > 0 && (
                            <div className="flex gap-2.5 overflow-x-auto w-full py-1.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                              {selectedProduct.images.map((imgUrl, i) => {
                                const isCurrent =
                                  (detailImageOverride ||
                                    selectedProduct.imageUrl) === imgUrl;
                                return (
                                  <button
                                    key={i}
                                    onClick={() =>
                                      setDetailImageOverride(imgUrl)
                                    }
                                    className={`relative w-16 h-16 rounded-xl overflow-hidden border cursor-pointer flex-shrink-0 transition-all duration-200 ${
                                      isCurrent
                                        ? "border-neon-blue ring-1 ring-neon-blue shadow-[0_0_8px_rgba(6,182,212,0.4)]"
                                        : "border-white/10 hover:border-white/30"
                                    }`}
                                  >
                                    <img
                                      src={imgUrl}
                                      alt={`${selectedProduct.title} view ${i + 1}`}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover"
                                    />
                                  </button>
                                );
                              })}
                            </div>
                          )}
                      </div>

                      {/* Sustainability Report info */}
                      <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-2.5 font-mono text-xs">
                        <div className="text-[10px] text-neon-green uppercase font-bold tracking-widest flex items-center gap-1">
                          <Compass className="w-4 h-4" /> environmental impact
                          ledger
                        </div>
                        <p className="text-slate-400 text-[11px] leading-relaxed">
                          {selectedProduct.sustainabilityReport}
                        </p>
                        <div className="flex justify-between text-[10px] text-slate-500 pt-1 border-t border-white/5">
                          <span>Carbon Offset Grade: A+++</span>
                          <span className="text-neon-green font-bold">
                            Eco rating: {selectedProduct.ecoScore}/100
                          </span>
                        </div>
                      </div>

                      {/* EMI spending projections info */}
                      <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2 font-mono text-[10px] text-slate-400">
                        <span className="text-[9px] uppercase tracking-wider text-slate-500 block">
                          Financial Projections
                        </span>
                        <div className="flex justify-between">
                          <span>Monthly installments path:</span>
                          <span className="text-slate-200">
                            12 dynamic steps
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Average weekly allocation:</span>
                          <span className="text-neon-blue font-bold">
                            ₹
                            {Math.round(
                              selectedProduct.financialInsights.weeklyCost,
                            ).toLocaleString("en-IN")}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Spend margin risk profile:</span>
                          <span
                            className={`font-bold uppercase ${selectedProduct.financialInsights.budgetImpact === "high" ? "text-neon-pink" : "text-neon-yellow"}`}
                          >
                            {selectedProduct.financialInsights.budgetImpact}{" "}
                            Impact
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 2. Middle Specifications & Bidding buttons */}
                    <div className="lg:col-span-7 space-y-6">
                      {/* Headline title details */}
                      <div className="space-y-2">
                        <span className="text-xs font-mono uppercase text-neon-blue tracking-widest">
                          {selectedProduct.brand}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-display font-black text-white leading-tight uppercase">
                          {selectedProduct.title}
                        </h2>

                        <div className="flex flex-wrap gap-2.5 items-center font-mono text-[11px]">
                          <span className="text-neon-yellow">
                            ★ rating: {selectedProduct.rating} / 5.0
                          </span>
                          <span>•</span>
                          <span
                            className={
                              selectedProduct.stock > 0
                                ? "text-neon-green"
                                : "text-neon-pink"
                            }
                          >
                            {selectedProduct.stock > 0
                              ? `ONLINE IN STORES (${selectedProduct.stock} units)`
                              : "OUT_OF_GRID"}
                          </span>
                          <span>•</span>
                          <span className="text-slate-400">
                            Drone cargo: {selectedProduct.deliveryEstimate}
                          </span>
                        </div>
                      </div>

                      {/* Long description text */}
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {selectedProduct.description}
                      </p>

                      <div className="p-4 bg-slate-900/40 rounded-xl border border-white/5 space-y-1">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                          NEXUS AI COMPREHENSIVE SUMMARY
                        </span>
                        <p className="text-xs text-slate-300 font-mono italic">
                          "{selectedProduct.aiSummary}"
                        </p>
                      </div>

                      {/* Actions buttons shelf */}
                      <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-white/10 bg-black/45">
                        <div className="flex-1">
                          <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-widest">
                            Local Retail Price
                          </span>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-mono font-bold text-white tracking-wider text-glow-blue">
                              ₹{selectedProduct.price.toLocaleString("en-IN")}
                            </span>
                            <span className="text-xs text-slate-500 line-through">
                              ₹
                              {selectedProduct.prevPrice.toLocaleString(
                                "en-IN",
                              )}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 items-center">
                          <button
                            onClick={() => handleAddToCart(selectedProduct)}
                            className="py-2.5 px-6 font-mono font-bold text-xs rounded-xl bg-neon-blue/20 hover:bg-neon-blue/35 border border-neon-blue/50 text-neon-blue cursor-pointer transition-all"
                          >
                            📥 SECURE SPEC SHEET
                          </button>

                          <button
                            onClick={() => toggleWishlist(selectedProduct)}
                            className={`py-2.5 px-5 font-mono font-bold text-xs rounded-xl border cursor-pointer transition-all flex items-center gap-1.5 ${
                              wishlist.some((w) => w.id === selectedProduct.id)
                                ? "bg-fuchsia-500/20 border-fuchsia-500 text-fuchsia-400"
                                : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                            }`}
                          >
                            <Heart
                              className="w-3.5 h-3.5"
                              fill={
                                wishlist.some(
                                  (w) => w.id === selectedProduct.id,
                                )
                                  ? "currentColor"
                                  : "none"
                              }
                            />
                            {wishlist.some((w) => w.id === selectedProduct.id)
                              ? "WISHLISTED"
                              : "WISH LIST"}
                          </button>

                          {selectedProduct.negotiable && (
                            <button
                              onClick={() =>
                                handleNegotiateTrigger(selectedProduct)
                              }
                              className="py-2.5 px-6 font-mono font-bold text-xs rounded-xl bg-neon-green/15 hover:bg-neon-green/30 border border-neon-green/50 text-neon-green cursor-pointer transition-all animate-bounce"
                            >
                              🗣️ TRIGGER AI BIDDING
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Dynamic Recharts plotting visualizer component */}
                      <PriceTrackerChart
                        data={selectedProduct.priceHistory}
                        currentPrice={selectedProduct.price}
                      />

                      {/* Accessories companion pairings package */}
                      <VirtualOutfitAssistant
                        product={selectedProduct}
                        catalog={products}
                        onProductSelect={(prod) => {
                          setSelectedProduct(prod);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        onAddToCart={(prod) => handleAddToCart(prod)}
                      />

                      {/* Sentiment Analyzer list */}
                      <ReviewAnalyzer product={selectedProduct} />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* AI PANEL CONTROL DASHBOARD TAB */}
              {activeTab === "dashboard" && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 pt-4"
                >
                  <div>
                    <h2 className="font-display font-medium text-xl text-white tracking-widest uppercase">
                      CENTRAL DIRECT PROCESSING CORE
                    </h2>
                    <p className="font-mono text-[9px] text-slate-400 mt-1 uppercase tracking-wider">
                      Analyzing expenditures, sub-orbital vectors, and smart
                      optimizations
                    </p>
                  </div>

                  {/* Smart Cart Optimizer warnings panel */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* 1. Smart Cart suggestions */}
                    <div className="p-5 rounded-2xl cyber-glass border border-white/10 space-y-4">
                      <h3 className="font-display font-semibold text-xs text-neon-blue tracking-widest uppercase flex items-center gap-2">
                        <Sparkles className="w-5 h-5 animate-pulse" /> SENSORY
                        CART OVERRIDE COMPILER
                      </h3>

                      {cart.length === 0 ? (
                        <p className="text-xs font-mono text-slate-500 leading-relaxed py-6">
                          Cart ledger is vacant. Load items to trigger automatic
                          budget alternatives and replacement algorithms.
                        </p>
                      ) : (
                        <div className="space-y-4">
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            NEXUS analytical grids have scanned your active
                            shopping list. See suggestions to bolster carbon
                            conservation and decant savings:
                          </p>

                          <div className="space-y-3">
                            {cart.map((item, index) => {
                              // Find an alternative that is cheaper and/or has high eco score in products catalog
                              const alternative = products.find(
                                (p) =>
                                  p.id !== item.product.id &&
                                  p.category === item.product.category &&
                                  p.price < item.product.price,
                              );
                              if (alternative) {
                                return (
                                  <div
                                    key={index}
                                    className="p-3 bg-slate-900 rounded-xl border border-white/5 space-y-2 font-mono text-xs"
                                  >
                                    <div className="flex justify-between items-baseline text-[10px] text-slate-500 mb-1">
                                      <span>
                                        Active items: {item.product.title}
                                      </span>
                                      <span className="text-neon-pink">
                                        Over-spend risk
                                      </span>
                                    </div>
                                    <div className="flex justify-between items-center text-slate-300">
                                      <span>Swap with alternative:</span>
                                      <span className="text-neon-green font-bold">
                                        {alternative.title} (-₹
                                        {Math.round(
                                          item.product.price -
                                            alternative.price,
                                        ).toLocaleString("en-IN")}
                                        )
                                      </span>
                                    </div>
                                    <div className="flex justify-between items-center pt-1.5 border-t border-white/5">
                                      <span className="text-[10px]">
                                        Eco gains: +
                                        {Math.round(
                                          alternative.ecoScore -
                                            item.product.ecoScore,
                                        )}
                                        %
                                      </span>
                                      <button
                                        onClick={() =>
                                          handleSmartReplacement(
                                            item.product.id,
                                            alternative,
                                          )
                                        }
                                        className="px-2 py-1 bg-neon-green/20 hover:bg-neon-green/35 text-neon-green rounded border border-neon-green/45 text-[10px] font-bold cursor-pointer transition-all"
                                      >
                                        EXECUTE SWAP
                                      </button>
                                    </div>
                                  </div>
                                );
                              }
                              return null;
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 2. Sub-orbital Flight canvas visualization */}
                    <div className="p-5 rounded-2xl cyber-glass border border-white/10 space-y-4 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display font-semibold text-xs text-neon-pink tracking-widest uppercase flex items-center gap-2">
                          <Activity className="w-5 h-5" /> SUB-ORBITAL FLIGHT
                          VECTORS SIM
                        </h3>
                        <p className="text-[11px] text-slate-400 leading-relaxed mt-2.5 font-mono">
                          Monitoring orbital air delivery corridors. Real-time
                          diagnostic coordinate projection with active friction
                          analysis.
                        </p>
                      </div>

                      <div className="bg-slate-950 rounded-xl overflow-hidden border border-white/5 my-3">
                        <canvas
                          ref={canvasRef}
                          width={480}
                          height={240}
                          className="w-full h-auto block"
                        />
                      </div>

                      <div className="flex justify-between font-mono text-[9px] text-slate-500 uppercase">
                        <span>Drone pad sector status: clear</span>
                        <span>Airspace congestion ratio: 12%</span>
                      </div>
                    </div>
                  </div>

                  {/* Trend analysis segment */}
                  <div className="p-5 rounded-2xl cyber-glass border border-white/10 space-y-4">
                    <h3 className="font-display font-semibold text-xs text-neon-purple tracking-widest uppercase flex items-center gap-1.5 pb-2 border-b border-white/5">
                      <TrendingUp className="w-5 h-5" /> A.I. 60-DAY POPULARITY
                      PREDICTION REGISTRY
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                      {products.slice(10, 13).map((item, index) => (
                        <div
                          key={index}
                          className="p-3.5 rounded-xl bg-slate-900 border border-white/5 flex gap-3.5 items-center"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-slate-200 truncate">
                              {item.title}
                            </h4>
                            <div className="flex justify-between items-baseline mt-1 text-[9px]">
                              <span className="text-neon-purple">
                                Rising trend: +{item.trendingScore}%
                              </span>
                              <span className="text-neon-green font-bold">
                                Buy Grade
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* USER PROFILE DASHBOARD TAB */}
              {activeTab === "profile" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 pt-4"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile credentials */}
                    <div className="p-5 rounded-2xl cyber-glass border border-white/10 space-y-6 h-fit">
                      <div className="flex flex-col items-center justify-center text-center pb-4 border-b border-white/5">
                        <div className="w-16 h-16 rounded-full bg-slate-950 border-2 border-neon-blue flex items-center justify-center mb-3.5 shadow-[0_0_15px_rgba(0,240,255,0.25)]">
                          <span className="font-display font-bold text-lg text-neon-blue">
                            R_X
                          </span>
                        </div>
                        <h3 className="font-display font-semibold text-base text-white uppercase">
                          {profile.name}
                        </h3>
                        <span className="font-mono text-[9px] text-[#bd00ff] tracking-widest uppercase mt-0.5">
                          {profile.loyaltyTier}
                        </span>
                      </div>

                      <div className="space-y-3 font-mono text-xs">
                        <div className="flex justify-between border-b border-white/5 py-1">
                          <span className="text-slate-400">
                            Main matrix ledger ID:
                          </span>
                          <span className="text-slate-200">
                            {profile.email}
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 py-1">
                          <span className="text-slate-400">
                            Payment Authorization:
                          </span>
                          <span className="text-neon-blue font-bold">
                            UPI / Cards Active
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 py-1">
                          <span className="text-slate-400">
                            Preferred Logistics Hub:
                          </span>
                          <span className="text-slate-200">
                            Express India Node
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 py-1">
                          <span className="text-slate-400">
                            Current active mood index:
                          </span>
                          <span className="text-neon-pink font-bold">
                            {profile.mood}
                          </span>
                        </div>
                      </div>

                      {/* Accomplishment tiers */}
                      <div className="space-y-3 pt-3 border-t border-white/5">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                          Unlocked Badges
                        </span>
                        <div className="grid grid-cols-2 gap-2 font-mono text-[9px] text-center">
                          <div className="p-2 border border-neon-green/30 bg-neon-green/5 text-neon-green rounded-lg">
                            🗣️ Giga-Bargainer (+3%)
                          </div>
                          <div className="p-2 border border-neon-blue/30 bg-neon-blue/5 text-neon-blue rounded-lg">
                            🌱 Carbon Ranger (-10%)
                          </div>
                        </div>
                      </div>

                      {/* Disconnect active ledger */}
                      <div className="pt-4 border-t border-white/5">
                        <button
                          onClick={handleLogout}
                          className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500/50 text-red-100 hover:text-white rounded-xl text-xs font-mono font-bold uppercase cursor-pointer transition-all flex items-center justify-center gap-2 shadow-[0_0_8px_rgba(239,68,68,0.1)]"
                        >
                          <LogOut className="w-3.5 h-3.5" /> Disconnect
                          Cognitive Link
                        </button>
                      </div>
                    </div>

                    {/* Tracking Alerts and watchlist */}
                    <div className="lg:col-span-2 space-y-6">
                      {/* Active Wishlist watching and price alerts */}
                      <div className="p-5 rounded-2xl cyber-glass border border-white/10 space-y-4">
                        <h3 className="font-display font-semibold text-xs text-neon-blue tracking-widest uppercase pb-2 border-b border-white/5 flex justify-between items-center">
                          <span>WATCHLIST PRICE SIGNALS MONITOR</span>
                          <span className="text-[9px] font-mono font-medium text-slate-400">
                            TRACKING_GRID
                          </span>
                        </h3>

                        {wishlist.length === 0 ? (
                          <p className="text-xs font-mono text-slate-500 py-6 text-center leading-relaxed">
                            No active items registered on monitoring grid. Add
                            custom products by clicking their heart icon.
                          </p>
                        ) : (
                          <div className="space-y-4.5">
                            {wishlist.map((item, idx) => (
                              <div
                                key={idx}
                                className="p-3 bg-slate-900 border border-white/5 rounded-xl font-mono text-xs flex justify-between items-center gap-4"
                              >
                                <div className="flex gap-3 items-center min-w-0">
                                  <img
                                    src={item.imageUrl}
                                    alt={item.title}
                                    referrerPolicy="no-referrer"
                                    className="w-10 h-10 rounded-lg object-cover"
                                  />
                                  <div className="min-w-0">
                                    <h4 className="font-semibold text-slate-200 truncate">
                                      {item.title}
                                    </h4>
                                    <span className="text-[10px] text-slate-400">
                                      Original price: ₹
                                      {item.price.toLocaleString("en-IN")}
                                    </span>
                                  </div>
                                </div>

                                <div className="text-right shrink-0">
                                  <span className="text-neon-pink font-bold block">
                                    -₹
                                    {Math.round(
                                      item.price * 0.12,
                                    ).toLocaleString("en-IN")}{" "}
                                    Drop expected
                                  </span>
                                  <div className="flex gap-2 justify-end mt-1.5">
                                    <button
                                      onClick={() => handleAddToCart(item)}
                                      className="px-2 py-1 bg-neon-blue/20 hover:bg-neon-blue/35 text-neon-blue rounded text-[9px] font-bold cursor-pointer transition-all uppercase"
                                    >
                                      LOAD
                                    </button>
                                    <button
                                      onClick={() => toggleWishlist(item)}
                                      className="px-2 py-1 bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded text-[9px] font-bold cursor-pointer transition-all uppercase"
                                      title="Remove from monitoring watchlist"
                                    >
                                      REMOVE
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* DYNAMIC CART & CHECKOUT PAGE TAB */}
              {activeTab === "cart" && (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 pt-4"
                >
                  <div className="border-b border-white/5 pb-4">
                    <h2 className="font-display font-bold text-2xl text-white tracking-wide uppercase">
                      Secure Checkout Ledger
                    </h2>
                    <p className="font-mono text-[9px] text-slate-400 mt-1 uppercase tracking-wider">
                      Decanting wallet logs and checking blockchain parameters
                    </p>
                  </div>

                  {cart.length === 0 ? (
                    <div className="text-center py-20 bg-slate-950/65 p-8 rounded-2xl border border-white/5 text-slate-400 font-mono">
                      <ShoppingBag className="w-12 h-12 mx-auto text-slate-600 mb-3 animate-bounce" />
                      <p className="text-sm font-bold text-slate-300 mb-1">
                        YOUR CHECKOUT QUEUE IS VACANT
                      </p>
                      <p className="text-xs">
                        Browse the core product registry and lock custom
                        components from the grid.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left List of Cart grid items */}
                      <div className="lg:col-span-8 space-y-4">
                        {cart.map((item, index) => (
                          <div
                            key={index}
                            className="p-4 rounded-xl bg-slate-900 border border-white/5 flex gap-4 items-center justify-between font-mono text-xs"
                          >
                            <div className="flex gap-4 items-center min-w-0">
                              <img
                                src={item.product.imageUrl}
                                alt={item.product.title}
                                referrerPolicy="no-referrer"
                                className="w-14 h-14 object-cover rounded-lg border border-white/5"
                              />
                              <div className="min-w-0">
                                <h4 className="font-semibold text-slate-200 truncate">
                                  {item.product.title}
                                </h4>
                                <span className="text-[10px] text-slate-500 block">
                                  Category index: {item.product.category}
                                </span>
                                <div className="flex items-center gap-1.5 mt-1.5">
                                  {item.negotiatedPrice ? (
                                    <span className="text-neon-green px-1.5 py-0.5 rounded bg-neon-green/10 text-[9px] font-bold border border-neon-green/30">
                                      Negotiated price: ₹
                                      {item.negotiatedPrice.toLocaleString(
                                        "en-IN",
                                      )}
                                    </span>
                                  ) : (
                                    <span className="text-neon-blue font-bold">
                                      ₹
                                      {item.product.price.toLocaleString(
                                        "en-IN",
                                      )}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-4.5 shrink-0">
                              <span className="text-slate-300">
                                Qty: {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  handleRemoveFromCart(item.product.id)
                                }
                                className="p-2 bg-slate-950 hover:bg-neon-pink/15 text-slate-500 hover:text-neon-pink rounded-xl border border-white/5 transition-all cursor-pointer"
                                title="Remove log item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Right cost breakdown parameters panel */}
                      <div className="lg:col-span-4 p-5 rounded-2xl cyber-glass border border-white/10 space-y-6 h-fit font-mono">
                        <h3 className="font-display font-semibold text-xs text-slate-200 tracking-widest uppercase border-b border-white/5 pb-2">
                          ORDER PRICE CONSOLIDATION
                        </h3>

                        <div className="space-y-3 text-xs text-slate-300">
                          <div className="flex justify-between">
                            <span>Items gross cost:</span>
                            <span className="text-slate-100">
                              ₹
                              {cart
                                .reduce(
                                  (s, c) => s + c.product.price * c.quantity,
                                  0,
                                )
                                .toLocaleString("en-IN")}
                            </span>
                          </div>
                          <div className="flex justify-between text-neon-green">
                            <span>Dynamic AI bargain saving:</span>
                            <span>
                              -₹
                              {cart
                                .reduce(
                                  (s, c) =>
                                    s +
                                    (c.negotiatedPrice
                                      ? Math.round(
                                          c.product.prevPrice -
                                            c.negotiatedPrice,
                                        )
                                      : 0),
                                  0,
                                )
                                .toLocaleString("en-IN")}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Drone delivery gas offset:</span>
                            <span className="text-neon-blue">
                              ZERO_EMISSIONS
                            </span>
                          </div>

                          <div className="flex justify-between font-bold text-sm text-glow-blue text-white border-t border-white/10 pt-3">
                            <span>Net Payable Amount:</span>
                            <span>
                              ₹
                              {cart
                                .reduce(
                                  (s, c) => s + c.product.price * c.quantity,
                                  0,
                                )
                                .toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Payment Gateway Selector */}
                        <div className="border-t border-white/15 pt-4 space-y-4">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                            DECRYPT ROUTING PORTAL
                          </span>

                          <div className="grid grid-cols-2 gap-2 text-[10px] text-center font-bold">
                            <button
                              type="button"
                              onClick={() => setPaymentMethod("upi")}
                              className={`p-2 border rounded-xl transition-all cursor-pointer truncate ${paymentMethod === "upi" ? "border-[#06b6d4] bg-[#06b6d4]/10 text-[#06b6d4]" : "border-white/5 text-slate-400 hover:text-white"}`}
                            >
                              📱 UPI TRANSFER
                            </button>
                            <button
                              type="button"
                              onClick={() => setPaymentMethod("card")}
                              className={`p-2 border rounded-xl transition-all cursor-pointer truncate ${paymentMethod === "card" ? "border-[#bd00ff] bg-[#bd00ff]/10 text-[#bd00ff]" : "border-white/5 text-slate-400 hover:text-white"}`}
                            >
                              💳 SECURE CARD
                            </button>
                            <button
                              type="button"
                              onClick={() => setPaymentMethod("net_banking")}
                              className={`p-2 border rounded-xl transition-all cursor-pointer truncate ${paymentMethod === "net_banking" ? "border-[#eab308] bg-[#eab308]/10 text-[#eab308]" : "border-white/5 text-slate-400 hover:text-white"}`}
                            >
                              🏦 NET BANKING
                            </button>
                            <button
                              type="button"
                              onClick={() => setPaymentMethod("cod")}
                              className={`p-2 border rounded-xl transition-all cursor-pointer truncate ${paymentMethod === "cod" ? "border-[#22c55e] bg-[#22c55e]/10 text-[#22c55e]" : "border-white/5 text-slate-400 hover:text-white"}`}
                            >
                              🚚 CASH ON DELIVERY
                            </button>
                          </div>

                          {/* Payment Sub-Forms with animations or simple boxes */}
                          <div className="bg-black/35 p-3.5 rounded-xl border border-white/5 space-y-3">
                            {paymentMethod === "upi" && (
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] text-slate-400">
                                    Scan BHIM UPI QR Code:
                                  </span>
                                  <span className="text-[9px] text-[#06b6d4] bg-[#06b6d4]/10 px-1 py-0.5 rounded">
                                    Dynamic QR
                                  </span>
                                </div>

                                {/* Generative styling mock QR */}
                                <div className="flex justify-center py-2">
                                  <div className="p-3 bg-white rounded-lg inline-block shadow-lg">
                                    <div className="w-24 h-24 bg-slate-900 flex items-center justify-center relative border border-slate-300">
                                      {/* Dynamic grid decoration to mimic QR */}
                                      <div className="absolute top-2 left-2 w-5 h-5 bg-white border-4 border-slate-900"></div>
                                      <div className="absolute top-2 right-2 w-5 h-5 bg-white border-4 border-slate-900"></div>
                                      <div className="absolute bottom-2 left-2 w-5 h-5 bg-white border-4 border-slate-900"></div>
                                      <div className="font-mono text-[8px] text-white tracking-widest text-center opacity-85 uppercase font-bold">
                                        NEXUS QR
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-[9px] text-slate-400 uppercase tracking-wider pb-1">
                                    Or Input vpa handle (UPI ID):
                                  </label>
                                  <input
                                    type="text"
                                    placeholder="runner@upi"
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                    className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-[#06b6d4]/50"
                                  />
                                </div>
                              </div>
                            )}

                            {paymentMethod === "card" && (
                              <div className="space-y-2 text-xs">
                                <div>
                                  <label className="block text-[9px] text-slate-400 uppercase tracking-wider pb-1">
                                    Card Designation Identifier:
                                  </label>
                                  <input
                                    type="text"
                                    placeholder="16-digit Cyber Ledger card number"
                                    value={cardNumber}
                                    onChange={(e) =>
                                      setCardNumber(e.target.value)
                                    }
                                    maxLength={19}
                                    className="w-full px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-[#bd00ff]/50"
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="block text-[9px] text-slate-400 uppercase tracking-wider pb-1">
                                      Expiry Index:
                                    </label>
                                    <input
                                      type="text"
                                      placeholder="MM/YY"
                                      value={cardExpiry}
                                      onChange={(e) =>
                                        setCardExpiry(e.target.value)
                                      }
                                      maxLength={5}
                                      className="w-full px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-[9px] text-slate-400 uppercase tracking-wider pb-1">
                                      Node hash (CVV):
                                    </label>
                                    <input
                                      type="password"
                                      placeholder="***"
                                      value={cardCVV}
                                      onChange={(e) =>
                                        setCardCVV(e.target.value)
                                      }
                                      maxLength={3}
                                      className="w-full px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none"
                                    />
                                  </div>
                                </div>
                                <div>
                                  <label className="block text-[9px] text-slate-400 uppercase tracking-wider pb-1">
                                    Operator Signature (Holder Name):
                                  </label>
                                  <input
                                    type="text"
                                    placeholder="Cardholder Name"
                                    value={cardHolder}
                                    onChange={(e) =>
                                      setCardHolder(e.target.value)
                                    }
                                    className="w-full px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-[#bd00ff]/50"
                                  />
                                </div>
                              </div>
                            )}

                            {paymentMethod === "net_banking" && (
                              <div className="space-y-2">
                                <label className="block text-[9px] text-slate-400 uppercase tracking-wider pb-1">
                                  Select Active Bank Portal:
                                </label>
                                <select
                                  value={selectedBank}
                                  onChange={(e) =>
                                    setSelectedBank(e.target.value)
                                  }
                                  className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs text-slate-200 focus:outline-none"
                                >
                                  <option value="State Bank of India">
                                    State Bank of India (SBI)
                                  </option>
                                  <option value="HDFC Bank">HDFC Bank</option>
                                  <option value="ICICI Bank">ICICI Bank</option>
                                  <option value="Axis Bank">Axis Bank</option>
                                  <option value="Kotak Mahindra Bank">
                                    Kotak Mahindra Bank
                                  </option>
                                </select>
                                <span className="text-[9px] text-slate-500 block text-center italic mt-1 pb-1">
                                  Integrated with net banking gateway
                                  authorization
                                </span>
                              </div>
                            )}

                            {paymentMethod === "cod" && (
                              <div className="space-y-1 text-center py-2.5">
                                <div className="text-[11px] text-emerald-400 font-bold uppercase">
                                  Cash on Delivery Handled
                                </div>
                                <span className="text-[9px] text-slate-450 block leading-relaxed px-1">
                                  Ensure cash availability upon delivery drone
                                  node docking. Zero advance ledger holds.
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={handleCompletePurchase}
                          className="w-full py-3 bg-radial from-neon-purple to-neon-blue text-white font-mono text-xs font-bold rounded-xl tracking-wider cursor-pointer transition-all shadow-[0_0_15px_rgba(189,0,255,0.3)] hover:scale-103 text-center"
                        >
                          🚀 APPROVE SECURE TRANSACTION
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* ORDERS & LIVE TRACKING TAB */}
              {activeTab === "orders" && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 pt-4 font-mono text-xs text-slate-300"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h2 className="font-display font-medium text-xl text-white tracking-widest uppercase flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                        CARGO ORDERS & LIVE TRACKING
                      </h2>
                      <p className="font-mono text-[9px] text-slate-400 mt-1 uppercase tracking-wider">
                        Drone navigation pathways and delivery handovers
                      </p>
                    </div>
                    {orders.length > 0 && (
                      <button
                        onClick={() => {
                          syncOrdersCache([]);
                          triggerNotification("Cleared order archives.");
                        }}
                        className="px-3.5 py-1.5 border border-red-500/20 hover:border-red-500/55 rounded-lg bg-red-500/10 text-red-400 text-[10px] tracking-wider uppercase transition-all"
                      >
                        Wipe Order History
                      </button>
                    )}
                  </div>

                  {orders.length === 0 ? (
                    <div className="p-12 text-center rounded-2xl border border-white/5 bg-black/30 backdrop-blur-md space-y-4">
                      <div className="w-16 h-16 rounded-full bg-cyan-500/5 border border-cyan-500/10 flex items-center justify-center mx-auto text-cyan-400">
                        <span className="text-2xl animate-pulse">🛰️</span>
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-sm text-slate-200 tracking-wider uppercase">
                          No Active Deliveries Registered
                        </h3>
                        <p className="text-[10px] text-slate-500 max-w-sm mx-auto mt-1 leading-relaxed">
                          Your logistical queue is currently clear. Once you approve a transaction/checkout in the cart page, custom express cargo drones are dispatched immediately.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab("products")}
                        className="px-4 py-2 border border-cyan-500/35 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all"
                      >
                        Assemble Shopping Cart
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {orders.map((order, oIdx) => {
                        const steps = ["Ordered", "Dispatched", "In Transit", "Delivered"];
                        const currentStepIdx = steps.indexOf(order.status) !== -1 ? steps.indexOf(order.status) : 0;

                        return (
                          <div
                            key={order.id}
                            className="p-5 sm:p-6 rounded-2xl cyber-glass border border-white/10 space-y-6"
                          >
                            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-white/5">
                              <div>
                                <div className="flex items-center gap-2.5">
                                  <span className="text-neon-blue font-bold tracking-widest text-sm">
                                    {order.id}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[#06b6d4] text-[9px] font-black tracking-widest uppercase">
                                    {order.status}
                                  </span>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">
                                  Registry Date: {new Date(order.timestamp).toLocaleString("en-IN")} • Gateway: {order.paymentMethod}
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center gap-3">
                                <div className="text-right">
                                  <span className="text-[9px] tracking-wider text-slate-500 block uppercase">
                                    Total Value
                                  </span>
                                  <span className="text-sm font-bold text-white font-sans">
                                    ₹{order.totalAmount.toLocaleString("en-IN")}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-4 pt-1">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                                  <span>🚀 LIQUID TRANSIT PATHWAY</span>
                                  <span className="text-slate-500">•</span>
                                  <span className="text-cyan-400 font-normal normal-case font-mono">
                                    Code: {order.trackingCode}
                                  </span>
                                </span>
                                <span className="text-[9px] text-slate-400">
                                  Last scan: {new Date(order.statusUpdatedTime).toLocaleTimeString("en-IN")}
                                </span>
                              </div>

                              <div className="relative pt-6 pb-2">
                                <div className="absolute top-[35px] left-0 right-0 h-1 bg-white/10 rounded" />
                                <div
                                  className="absolute top-[35px] left-0 h-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded transition-all duration-500"
                                  style={{ width: `${(currentStepIdx / (steps.length - 1)) * 100}%` }}
                                />

                                <div className="relative flex justify-between items-center">
                                  {steps.map((st, sIdx) => {
                                    const isActive = sIdx <= currentStepIdx;
                                    const isCurrent = sIdx === currentStepIdx;
                                    return (
                                      <div key={st} className="flex flex-col items-center">
                                        <div
                                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500 text-[10px] z-10 ${
                                            isActive
                                              ? isCurrent
                                                ? "bg-black border-cyan-400 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.6)] animate-pulse"
                                                : "bg-[#06b6d4] border-[#06b6d4] text-white"
                                              : "bg-[#1e293b] border-white/10 text-slate-500"
                                          }`}
                                        >
                                          {sIdx === 0 && "📌"}
                                          {sIdx === 1 && "🛸"}
                                          {sIdx === 2 && "🌆"}
                                          {sIdx === 3 && "📦"}
                                        </div>
                                        <span
                                          className={`text-[9px] font-bold tracking-wider mt-2.5 uppercase transition-colors duration-500 ${
                                            isActive
                                              ? isCurrent
                                                ? "text-cyan-400"
                                                : "text-slate-300"
                                              : "text-slate-600"
                                          }`}
                                        >
                                          {st}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>

                            <div className="pt-4 border-t border-white/5 space-y-3">
                              <span className="text-[9px] tracking-widest text-slate-500 block uppercase font-bold">
                                SECURED CARGO CONSIGNMENT ({order.items.reduce((sum, item) => sum + item.quantity, 0)} Units)
                              </span>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                {order.items.map((item, iIdx) => (
                                  <div
                                    key={iIdx}
                                    className="p-3 bg-white/5 border border-white/10 rounded-xl flex gap-3 items-center"
                                  >
                                    <img
                                      src={item.product?.imageUrl || "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100"}
                                      alt={item.product?.title}
                                      className="w-10 h-10 object-cover rounded-lg border border-white/10 shrink-0 bg-slate-900"
                                      referrerPolicy="no-referrer"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <h4 className="text-[11px] font-bold text-white truncate uppercase tracking-wide">
                                        {item.product?.title}
                                      </h4>
                                      <p className="text-[9px] text-slate-400 mt-0.5">
                                        ₹{item.product?.price?.toLocaleString("en-IN")} × {item.quantity} units
                                      </p>
                                    </div>
                                    <div className="text-right shrink-0">
                                      <span className="text-xs text-cyan-400 font-bold font-sans">
                                        ₹{(item.product?.price * item.quantity).toLocaleString("en-IN")}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}



              {/* PRODUCT COMPARISON MATRIX PAGE VIEW */}
              {activeTab === "comparison" && (
                <motion.div
                  key="comparison"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 pt-4"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
                    <div>
                      <h2 className="font-display font-semibold text-xl text-white tracking-widest uppercase text-glow-blue flex items-center gap-2">
                        <ArrowLeftRight className="w-5 h-5 text-neon-blue inline" />{" "}
                        COGNITIVE COMPARISON BAY
                      </h2>
                      <p className="font-mono text-[9px] text-slate-400 mt-1 uppercase tracking-wider">
                        Simulate real-time specs, microeconomics, and future
                        predictions side by side
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {compareList.length > 0 && (
                        <button
                          onClick={() => setCompareList([])}
                          className="px-4 py-1.5 bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 font-mono text-[10px] uppercase rounded-lg cursor-pointer transition-all shrink-0"
                        >
                          Clear Comparison Memory
                        </button>
                      )}
                      <button
                        onClick={() => setActiveTab("products")}
                        className="px-4 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-mono text-[10px] uppercase rounded-lg cursor-pointer transition-all shrink-0"
                      >
                        View Catalog Grid
                      </button>
                    </div>
                  </div>

                  {/* Diagnostic Quick Preset Loader Panel */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-slate-900 to-indigo-500/10 border border-white/10 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
                    <div className="space-y-1 text-center sm:text-left">
                      <h3 className="font-display text-xs font-bold text-slate-100 flex items-center justify-center sm:justify-start gap-2">
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-450 opacity-75" style={{ backgroundColor: "#22d3ee" }}></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" style={{ backgroundColor: "#22d3ee" }}></span>
                        </span>
                        NEXUS SPECS DIAGNOSTIC SYNCHRONIZATION
                      </h3>
                      <p className="font-mono text-[9px] text-slate-400">
                        Populate compare bays instantly with all 8 requested tech products at once.
                      </p>
                    </div>
                    <button
                      id="btn-preload-diagnostic"
                      onClick={() => {
                        // Gather exactly our requested devices!
                        const targetIds = [
                          "prod-sma-17", // TP-Link Deco XE75
                          "prod-gam-17", // Secretlab TITAN Gaming Chair
                          "prod-sma-5",  // Philips Hue Smart LED Starter Kit
                          "prod-sma-11", // Ring Video Doorbell
                          "prod-fit-3",  // Fitbit Charge 6 Tracker
                          "prod-fit-11", // Adidas Defender Bag
                          "prod-fit-15", // Theragun Mini Massager
                          "prod-bea-17", // Kama Ayurveda Rose Water
                        ];
                        const matchedProducts = targetIds
                          .map(id => products.find(p => p.id === id))
                          .filter(Boolean);

                        if (matchedProducts.length > 0) {
                          setCompareList(matchedProducts);
                          triggerNotification("SYS: 8 high-fidelity requested diagnostic platforms resolved side-by-side.");
                        } else {
                          // Fallback dynamic match if IDs slightly shifted
                          const dynamicMatched = products.filter(p => {
                            const t = p.title.toLowerCase();
                            return t.includes("deco") || t.includes("titan evo") || t.includes("hue") || t.includes("doorbell") || t.includes("charge 6") || t.includes("defender") || t.includes("theragun") || t.includes("ayurveda");
                          });
                          setCompareList(dynamicMatched.slice(0, 8));
                          triggerNotification("SYS: Match filters synchronized 8 core tech portfolios.");
                        }
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 border border-cyan-400/40 hover:border-cyan-400 text-white font-mono text-[9px] uppercase font-bold tracking-wider rounded-xl cursor-pointer hover:scale-102 duration-300 shadow-md flex items-center justify-center gap-1.5 shrink-0"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      PRELOAD ALL 8 REQUESTED DEVICES SIDE-BY-SIDE
                    </button>
                  </div>

                  {/* Quick Selector Dropdown to add more when active slots < 8 */}
                  {compareList.length < 8 && (
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h3 className="font-display text-xs font-semibold text-slate-200 flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-neon-purple animate-pulse" />{" "}
                          ADD COMPANION PRODUCTS TO BAY
                        </h3>
                        <p className="font-mono text-[9px] text-slate-400">
                          Empty processing slots: {8 - compareList.length} of 8
                          bays available.
                        </p>
                      </div>
                      <div className="relative min-w-[260px]">
                        <select
                          onChange={(e) => {
                            const prodId = e.target.value;
                            if (!prodId) return;
                            const matched = products.find(
                              (p) => p.id === prodId,
                            );
                            if (matched) {
                              toggleCompare(matched);
                            }
                            e.target.value = ""; // reset dropdown
                          }}
                          className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue cursor-pointer"
                        >
                          <option value="">-- Choose Catalog Product --</option>
                          {products
                            .filter(
                              (p) => !compareList.some((cl) => cl.id === p.id),
                            )
                            .map((p) => (
                              <option key={p.id} value={p.id}>
                                [{p.brand.toUpperCase()}] {p.title} (₹
                                {p.price.toLocaleString("en-IN")})
                              </option>
                            ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {compareList.length === 0 ? (
                    <div className="text-center py-20 bg-slate-950/60 p-8 rounded-2xl border border-white/5 text-slate-400 font-mono">
                      <ArrowLeftRight
                        className="w-12 h-12 mx-auto text-slate-605 mb-4 animate-pulse text-neon-blue"
                        style={{ color: "#06b6d4" }}
                      />
                      <p className="text-sm font-bold text-slate-300 mb-1">
                        COMPARISON MEMORY INACTIVE
                      </p>
                      <p className="text-xs text-slate-500 mb-6 leading-relaxed max-w-sm mx-auto">
                        You have not registered any commodities to the
                        diagnostic grid. Use the dual-arrows icon on product
                        cards or query the Nexus Chatbot to trigger comparison
                        protocols.
                      </p>
                      <button
                        onClick={() => setActiveTab("products")}
                        className="px-5 py-2.5 bg-gradient-to-tr from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-white font-mono text-xs font-bold rounded-xl cursor-pointer hover:scale-103 duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] uppercase animate-pulse"
                      >
                        ACCESS CATALOG SPECS
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto border border-white/5 rounded-2xl bg-slate-950/40 backdrop-blur-md">
                      <table className="w-full text-left border-collapse table-fixed min-w-[700px]">
                        <thead>
                          <tr className="border-b border-white/10 bg-slate-900/40">
                            {/* Empty spacer row header for descriptors */}
                            <th className="p-4 text-xs font-mono text-slate-500 w-[180px] align-middle">
                              SPECIFICATION BAY
                            </th>
                            {compareList.map((item) => (
                              <th
                                key={item.id}
                                className="p-4 relative align-top border-l border-white/15 w-[220px]"
                              >
                                {/* Remove button */}
                                <button
                                  onClick={() => toggleCompare(item)}
                                  title="Evict from compare bay"
                                  className="absolute top-2 right-2 p-1 px-2 rounded-lg bg-black/40 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all border border-white/5 hover:border-red-500/30 cursor-pointer z-10 text-[9px] font-mono flex items-center gap-0.5"
                                >
                                  <span>EVICT</span>
                                </button>

                                <div className="space-y-3 pt-5 text-center flex flex-col items-center">
                                  <img
                                    src={item.imageUrl}
                                    alt={item.title}
                                    referrerPolicy="no-referrer"
                                    className="w-24 h-24 object-cover rounded-xl border border-white/5 shadow-md"
                                  />

                                  <div>
                                    <span className="text-[9px] font-mono uppercase text-cyan-400 block tracking-wider">
                                      {item.brand}
                                    </span>
                                    <h4
                                      className="font-display font-bold text-xs text-slate-100 hover:text-cyan-300 transition-colors line-clamp-2 mt-0.5 cursor-pointer"
                                      onClick={() => {
                                        setSelectedProduct(item);
                                        setActiveTab("detail");
                                      }}
                                    >
                                      {item.title}
                                    </h4>
                                    <span className="inline-block mt-2 text-[8px] font-mono font-bold tracking-widest px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-400">
                                      {item.category}
                                    </span>
                                  </div>
                                </div>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 font-mono text-xs">
                          {/* Price Point Row */}
                          <tr className="hover:bg-white/2 bg-black/15">
                            <td className="p-4 font-semibold text-slate-300 bg-black/20">
                              GRID PRICE
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-glow-blue font-bold text-slate-100 text-sm"
                              >
                                ₹{item.price.toLocaleString("en-IN")}
                              </td>
                            ))}
                          </tr>

                          {/* Prediction Target Row */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-slate-400">
                              AI PREDICTION
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10"
                              >
                                <span
                                  className={`font-bold ${item.futurePrice < item.price ? "text-emerald-400" : "text-fuchsia-400"}`}
                                >
                                  ₹{item.futurePrice.toLocaleString("en-IN")}{" "}
                                  <span className="text-[10px] opacity-80 font-normal">
                                    (
                                    {item.futurePrice < item.price
                                      ? "👇 Down"
                                      : "☝️ Up"}
                                    )
                                  </span>
                                </span>
                              </td>
                            ))}
                          </tr>

                          {/* Best Historic Price */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-slate-400">
                              RECORDED LOW
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-slate-300"
                              >
                                ₹
                                {item.bestHistoricPrice.toLocaleString("en-IN")}
                              </td>
                            ))}
                          </tr>

                          {/* Rating Score */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-slate-400">
                              FEEDBACK INDEX
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-slate-300"
                              >
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className="text-amber-405"
                                    style={{ color: "#f59e0b" }}
                                  >
                                    ★
                                  </span>
                                  <span className="font-bold text-slate-100">
                                    {item.rating}
                                  </span>
                                  <span className="text-[9px] text-slate-500">
                                    ({item.reviews.length} logs)
                                  </span>
                                </div>
                              </td>
                            ))}
                          </tr>

                          {/* Eco Score representation */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-slate-400">
                              ECO-SENSITIVE VALUE
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10"
                              >
                                <div className="space-y-1">
                                  <div className="flex justify-between items-center text-[10px] text-slate-300">
                                    <span>Index Rank</span>
                                    <span
                                      className={`font-bold ${item.ecoScore >= 80 ? "text-emerald-400" : "text-amber-400"}`}
                                    >
                                      {item.ecoScore}%
                                    </span>
                                  </div>
                                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                                    <div
                                      className={`h-full rounded-full ${item.ecoScore >= 80 ? "bg-gradient-to-r from-emerald-500 to-green-400" : "bg-gradient-to-r from-amber-500 to-yellow-400"}`}
                                      style={{ width: `${item.ecoScore}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </td>
                            ))}
                          </tr>

                          {/* Financial EMI cost */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-slate-400">
                              WEEKLY COMMODITY COST
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-slate-300"
                              >
                                <span className="text-slate-100 font-bold">
                                  ₹
                                  {item.financialInsights.weeklyCost.toLocaleString(
                                    "en-IN",
                                  )}
                                </span>{" "}
                                / wk
                                <div className="text-[10px] text-slate-500 mt-0.5">
                                  Budget load:{" "}
                                  <span className="uppercase text-slate-400 font-bold">
                                    {item.financialInsights.budgetImpact}
                                  </span>
                                </div>
                              </td>
                            ))}
                          </tr>

                          {/* Description AI Summary Row */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-slate-400 font-mono">
                              INTELLIGENT SUMMARY
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-[11px] text-slate-400 leading-normal whitespace-normal"
                              >
                                {item.aiSummary}
                              </td>
                            ))}
                          </tr>

                          {/* Specs Tags */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-slate-400">
                              METADATA FLAGS
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 whitespace-normal"
                              >
                                <div className="flex flex-wrap gap-1">
                                  {item.tags.slice(0, 4).map((tg, i) => (
                                    <span
                                      key={i}
                                      className="text-[9px] bg-slate-900 border border-white/5 text-slate-350 px-1.5 py-0.5 rounded"
                                    >
                                      #{tg}
                                    </span>
                                  ))}
                                </div>
                              </td>
                            ))}
                          </tr>

                          {/* Dimensions & Form Row */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-cyan-400/90 font-mono text-[9px] bg-black/5">
                              PHYSICAL FORM / DIMS
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-slate-300 leading-relaxed text-[11px] bg-black/5"
                              >
                                {getTechnicalSpecs(item).dimensions}
                              </td>
                            ))}
                          </tr>

                          {/* Power & Charging Row */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-cyan-400/90 font-mono text-[9px]">
                              POWER SOURCE / ENERGY
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-slate-300 leading-relaxed text-[11px]"
                              >
                                {getTechnicalSpecs(item).power}
                              </td>
                            ))}
                          </tr>

                          {/* Tech Wireless Row */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-cyan-400/90 font-mono text-[9px] bg-black/5">
                              DATA TRANSMISSION
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-slate-300 leading-relaxed text-[11px] bg-black/5"
                              >
                                {getTechnicalSpecs(item).wireless}
                              </td>
                            ))}
                          </tr>

                          {/* Smart Integration Row */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-cyan-400/90 font-mono text-[9px]">
                              SMART ECOSYSTEM COMPATIBILITY
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-slate-300 leading-relaxed text-[11px]"
                              >
                                {getTechnicalSpecs(item).integration}
                              </td>
                            ))}
                          </tr>

                          {/* Mechanical Durability Row */}
                          <tr className="hover:bg-white/2">
                            <td className="p-4 font-semibold text-cyan-400/90 font-mono text-[9px] bg-black/5">
                              STRENGTH CLASS / DURABILITY
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-slate-300 leading-relaxed text-[11px] bg-black/5"
                              >
                                {getTechnicalSpecs(item).durability}
                              </td>
                            ))}
                          </tr>

                          {/* Special Highlights Row */}
                          <tr className="hover:bg-white/2 bg-cyan-950/10">
                            <td className="p-4 font-semibold text-cyan-400 font-mono text-[9px]">
                              CORE DIAGNOSTIC SPEC HIGHLIGHT
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/10 text-cyan-250 font-bold leading-relaxed text-[11px] text-glow-blue"
                                style={{ color: "#a5f3fc" }}
                              >
                                {getTechnicalSpecs(item).highlight}
                              </td>
                            ))}
                          </tr>

                          {/* Action Triggers Row */}
                          <tr className="bg-slate-900/30">
                            <td className="p-4 font-semibold text-slate-300">
                              BAY DISCOVERY ACTIONS
                            </td>
                            {compareList.map((item) => (
                              <td
                                key={item.id}
                                className="p-4 border-l border-white/15 space-y-2"
                              >
                                <button
                                  onClick={() => handleAddToCart(item)}
                                  disabled={item.stock === 0}
                                  className="w-full py-1.5 bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-400 text-[10px] font-bold tracking-wider rounded-lg cursor-pointer transition-all uppercase flex items-center justify-center gap-1"
                                >
                                  <ShoppingCart className="w-3" />
                                  {item.stock === 0
                                    ? "OUT_GRID"
                                    : "LOAD_TO_CART"}
                                </button>

                                {item.negotiable ? (
                                  <button
                                    onClick={() => handleNegotiateTrigger(item)}
                                    className="w-full py-1.5 bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-450 text-[10px] font-bold tracking-wider rounded-lg cursor-pointer transition-all uppercase flex items-center justify-center gap-1"
                                    style={{ color: "#34d399" }}
                                  >
                                    🗣️ OPEN BARTER
                                  </button>
                                ) : (
                                  <button
                                    disabled
                                    className="w-full py-1.5 bg-slate-900 border border-white/5 text-slate-500 text-[10px] font-bold tracking-wider rounded-lg cursor-not-allowed uppercase text-center"
                                  >
                                    🔒 FIRM BASE
                                  </button>
                                )}
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </motion.div>
              )}

              {/* USER WISHLIST PAGE VIEW */}
              {activeTab === "wishlist" && (
                <motion.div
                  key="wishlist"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 pt-4"
                >
                  <div>
                    <h2 className="font-display font-semibold text-xl text-white tracking-widest uppercase text-glow-pink">
                      TELEMETRY WATCHLIST & SAVED SPECS
                    </h2>
                    <p className="font-mono text-[9px] text-slate-400 mt-1 uppercase tracking-wider">
                      Real-time price monitoring and reserved configurations
                    </p>
                  </div>

                  {wishlist.length === 0 ? (
                    <div className="text-center py-20 bg-slate-950/60 p-8 rounded-2xl border border-white/5 text-slate-400 font-mono">
                      <Heart className="w-12 h-12 mx-auto text-slate-600 mb-3 animate-pulse text-neon-pink" />
                      <p className="text-sm font-bold text-slate-300 mb-1">
                        NO COMMODITIES SAVED
                      </p>
                      <p className="text-xs mb-6 text-slate-500">
                        Your tracking grid is currently empty. Start hearting
                        items in our secure catalog registry.
                      </p>
                      <button
                        onClick={() => setActiveTab("products")}
                        className="px-5 py-2.5 bg-gradient-to-tr from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-white font-mono text-xs font-bold rounded-xl cursor-pointer hover:scale-103 duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] uppercase"
                      >
                        ACCESS SECURE LISTINGS
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {wishlist.map((p) => (
                        <ProductCard
                          key={p.id}
                          product={p}
                          onSelect={(prod) => {
                            setSelectedProduct(prod);
                            setActiveTab("detail");
                          }}
                          onAddToCart={(prod) => handleAddToCart(prod)}
                          onNegotiate={(prod) => handleNegotiateTrigger(prod)}
                          isWishlisted={true}
                          onToggleWishlist={(prod) => toggleWishlist(prod)}
                          isCompared={compareList.some(
                            (comp) => comp.id === p.id,
                          )}
                          onToggleCompare={toggleCompare}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* 5. FLOATING DYNAMIC BOT ASSISTANT */}
          <AIChatbot
            currentProduct={selectedProduct || undefined}
            onProductSelect={(prod) => {
              setSelectedProduct(prod);
              setActiveTab("detail");
            }}
            onTabChange={(tab) => {
              setActiveTab(tab);
              if (tab === "products") {
                setActiveCategory("All");
              }
            }}
            userName={profile.name}
            onSearch={handleNavbarSearch}
            products={products}
            onAddCompareProducts={handleAddCompareProducts}
          />

          {/* 6. MODAL INTERACTION DRAWER BARTER DIALOG */}
          <NegotiationDialog
            product={activeNegotiationProduct}
            isOpen={activeNegotiationProduct !== null}
            onClose={() => setActiveNegotiationProduct(null)}
            userLoyalty={profile.loyaltyTier}
            onAgreement={handleBargainAgreement}
          />
        </>
      )}

      {/* 7. BOTTOM AI TICKER BAR */}
      <footer className="mt-8 h-10 bg-black/80 backdrop-blur-md border-t border-white/5 px-8 flex items-center justify-between z-30 relative shrink-0">
        <div className="flex items-center gap-8 overflow-hidden">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              Network: Ethereum v4.2 Mainnet
            </span>
          </div>
          <div className="h-3 w-[1px] bg-white/10"></div>
          <div className="flex gap-6 whitespace-nowrap animate-pulse">
            <span className="text-[10px] font-mono text-cyan-400">
              $BTC +2.4%
            </span>
            <span className="text-[10px] font-mono text-fuchsia-400">
              $NEO +12.1%
            </span>
            <span
              className="text-[10px] font-mono text-emerald-450"
              style={{ color: "#34d399" }}
            >
              GAS: 12 Gwei
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              TRENDING: Cyber-Augmentics
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-bold text-slate-500">
            NEO-GEN CORE v0.98.2
          </span>
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-cyan-500"></div>
            <div className="w-1 h-3 bg-cyan-500/60"></div>
            <div className="w-1 h-3 bg-cyan-500/30"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
