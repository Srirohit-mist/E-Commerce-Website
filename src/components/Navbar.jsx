import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  Sparkles,
  Mic,
  MicOff,
  LogOut,
  ArrowLeftRight,
} from "lucide-react";

export default function Navbar({
  activeTab,
  onTabChange,
  cartCount,
  wishlistCount,
  compareCount = 0,
  onSearchSubmit,
  onVoiceSearchActive,
  isLoggedIn,
  onLogout,
  userProfile,
  onLoyaltyTierChange,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [voiceActive, setVoiceActive] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const sw = window;
    const SpeechClass = sw.SpeechRecognition || sw.webkitSpeechRecognition;
    if (SpeechClass) {
      const rec = new SpeechClass();
      rec.continuous = false;
      rec.lang = "en-US";
      rec.onstart = () => {
        setVoiceActive(true);
        onVoiceSearchActive(true);
      };

      rec.onend = () => {
        setVoiceActive(false);
        onVoiceSearchActive(false);
      };

      rec.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        if (transcript) {
          setSearchTerm(transcript);
          onSearchSubmit(transcript);
        }
      };

      recognitionRef.current = rec;
    }
  }, [onSearchSubmit, onVoiceSearchActive]);

  const toggleVoiceSearch = () => {
    if (!recognitionRef.current) {
      alert("Mic synthesis is not supported on this device's configuration.");
      return;
    }
    if (voiceActive) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleTriggerSearch = (e) => {
    e.preventDefault();
    onSearchSubmit(searchTerm);
  };

  return (
    <nav
      className="sticky top-0 z-40 w-full border-b border-white/10 bg-white/5 backdrop-blur-xl"
      id="nexus-master-navbar"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo Brand Brand */}
          <div
            onClick={() => onTabChange("landing")}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="relative w-10 h-10 bg-gradient-to-tr from-[#06b6d4] to-[#d946ef] rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.5)] group-hover:scale-105 transition-all">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="font-display font-black text-sm tracking-[0.15em] text-white text-glow-blue uppercase italic">
                NEXUS<span className="text-[#06b6d4]">COMMERCE</span>
              </span>
              <span className="text-[8px] font-mono tracking-widest text-[#d946ef] block uppercase font-bold">
                A.I. COGNITIVE NETWORK
              </span>
            </div>
          </div>

          {/* Search controls */}
          <form
            onSubmit={handleTriggerSearch}
            className="hidden md:flex flex-1 max-w-md relative"
          >
            <div className="relative w-full">
              <input
                type="text"
                placeholder={
                  voiceActive
                    ? "Phonetic capture listening..."
                    : "AI Search: 'Best gaming setup with aesthetic vibes'..."
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-20 py-2 bg-black/40 border border-white/10 rounded-full text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 transition-all"
              />

              <Search
                className="absolute left-3.5 top-2.5 w-4 h-4 text-cyan-450"
                style={{ color: "#06b6d4" }}
              />

              <div className="absolute right-12 top-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-[9px] text-cyan-350 font-bold uppercase tracking-wider pointer-events-none">
                Ask AI
              </div>

              <button
                type="button"
                onClick={toggleVoiceSearch}
                className={`absolute right-3.5 top-2 p-0.5 rounded transition-all ${voiceActive ? "text-neon-green scale-110" : "text-slate-400 hover:text-white"}`}
                title="Voice command search"
              >
                {voiceActive ? (
                  <Mic className="w-4 h-4 animate-ping" />
                ) : (
                  <MicOff className="w-4 h-4" />
                )}
              </button>
            </div>
          </form>

          {/* Nav Links Tabs switching */}
          <div className="hidden lg:flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
            {[
              { id: "products", name: "Secure List" },
              { id: "dashboard", name: "AI Control" },
              { id: "profile", name: "Cortex Profile" },
              { id: "orders", name: "My Orders" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${activeTab === tab.id ? "border-cyan-500/30 text-cyan-400 bg-cyan-500/10 shadow-[0_0_8px_rgba(6,182,212,0.1)]" : "border-transparent text-slate-400 hover:text-slate-100 hover:bg-white/5"}`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Navigation indicators */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Real-time comparison matrix */}
            <button
              onClick={() => onTabChange("comparison")}
              title="Compare specifications side-by-side"
              className={`relative p-2 rounded-xl border cursor-pointer transition-all ${
                activeTab === "comparison"
                  ? "bg-cyan-500/10 border-cyan-500 text-cyan-400 font-bold shadow-[0_0_10px_rgba(6,182,212,0.35)]"
                  : "bg-white/5 border-white/10 text-slate-400 hover:text-slate-200"
              }`}
            >
              <ArrowLeftRight className="w-4 h-4" />
              {compareCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 rounded-full border border-cyber-dark text-[8px] font-bold text-white flex items-center justify-center animate-pulse">
                  {compareCount}
                </span>
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => onTabChange("wishlist")}
              className="relative p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-slate-200 cursor-pointer transition-all"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#d946ef] rounded-full border border-cyber-dark text-[8px] font-bold text-white flex items-center justify-center animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => onTabChange("cart")}
              className="relative p-2 rounded-xl bg-white/5 border border-cyan-500/20 text-cyan-400 cursor-pointer transition-all shadow-[0_0_8px_rgba(6,182,212,0.1)] hover:shadow-[0_0_12px_rgba(6,182,212,0.25)]"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#c084fc] rounded-full border border-cyber-dark text-[8px] font-bold text-white flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile Avatar Quicklink */}
            <button
              onClick={() => onTabChange("profile")}
              className={`w-9 h-9 rounded-full border-2 p-0.5 shadow-lg flex items-center justify-center overflow-hidden cursor-pointer transition-all shrink-0 ${activeTab === "profile" ? "border-[#d946ef] shadow-[#d946ef]/20" : "border-[#d946ef]/20 hover:border-[#d946ef]/50"}`}
              title="Access Profile System"
            >
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                className="w-full h-full rounded-full bg-slate-800"
                alt="User"
              />
            </button>

            {/* Logout Action Trigger */}
            {isLoggedIn && onLogout && (
              <button
                onClick={onLogout}
                className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 cursor-pointer transition-all hover:bg-red-550/20 shadow-[0_0_8px_rgba(239,68,68,0.15)] hover:scale-105"
                title="Disconnect from Ledger"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
