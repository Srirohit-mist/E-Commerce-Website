import { motion } from "motion/react";
import {
  Sparkles,
  TrendingUp,
  Compass,
  Heart,
  ShoppingCart,
  ArrowLeftRight,
} from "lucide-react";

export default function ProductCard({
  product,
  onSelect,
  onAddToCart,
  onNegotiate,
  isWishlisted,
  onToggleWishlist,
  isCompared = false,
  onToggleCompare,
}) {
  // Analytical breakdown inline
  const getInlinePriceRating = () => {
    const p = product.price;
    const prev = product.prevPrice;
    const historic = product.bestHistoricPrice;

    if (p <= historic * 1.05) {
      return {
        label: "AI CORE: ROCK BOTTOM",
        color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10",
        score: 98,
        description: "Perfect buying window active.",
      };
    } else if (p < prev * 0.9) {
      return {
        label: "AI EVAL: UNDERPRICED",
        color: "text-cyan-400 border-cyan-500/25 bg-cyan-500/10",
        score: 86,
        description: "Fair utility value.",
      };
    } else if (p > prev * 1.05) {
      return {
        label: "AI EVAL: OVERPRICED",
        color: "text-fuchsia-400 border-fuchsia-500/25 bg-fuchsia-500/10",
        score: 45,
        description: "Negotiation bot suggested.",
      };
    } else {
      return {
        label: "AI EVAL: FAIR VALUE",
        color: "text-amber-400 border-amber-500/25 bg-amber-500/10",
        score: 72,
        description: "Steady grid margins.",
      };
    }
  };

  const ana = getInlinePriceRating();

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4 }}
      onClick={(e) => {
        const target = e.target;
        if (target.closest("button")) {
          return;
        }
        onSelect(product);
      }}
      className="relative flex flex-col rounded-[24px] overflow-hidden cursor-pointer bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 duration-300 group shadow-lg"
      id={`product-card-${product.id}`}
    >
      {/* 3D Grid Border Highlight */}
      <div className="absolute inset-0 border border-white/5 group-hover:border-white/15 rounded-[24px] pointer-events-none transition-all duration-300"></div>

      {/* Holographic Glowing scanner on hover */}
      <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-cyan-500/5 to-transparent rotate-45 transform translate-y-full group-hover:translate-y-[-100%] transition-transform duration-1000 ease-in-out pointer-events-none"></div>

      {/* Product Image Stage */}
      <div className="relative h-48 bg-black/40 overflow-hidden flex items-center justify-center p-3 border-b border-white/10">
        <img
          src={product.imageUrl}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-xl group-hover:scale-108 transition-transform duration-700 brightness-95 group-hover:brightness-105"
        />

        {/* Dynamic Category Overlay */}
        <span className="absolute top-3 left-3 text-[9px] font-mono tracking-widest uppercase bg-white/5 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded-md text-slate-300">
          {product.category}
        </span>

        {/* Dynamic Badges Block */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end z-30">
          {/* Wishlist Heart button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            className={`p-1.5 rounded-full border bg-white/5 backdrop-blur-md transition-all cursor-pointer ${
              isWishlisted
                ? "border-fuchsia-500 bg-fuchsia-500/20 text-fuchsia-400"
                : "border-white/15 text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Heart
              className="w-3.5 h-3.5"
              fill={isWishlisted ? "currentColor" : "none"}
            />
          </button>

          {/* Compare toggle button */}
          {onToggleCompare && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(product);
              }}
              title={
                isCompared
                  ? "Remove from comparison matrix"
                  : "Add to comparison matrix"
              }
              className={`p-1.5 rounded-full border bg-white/5 backdrop-blur-md transition-all cursor-pointer ${
                isCompared
                  ? "border-cyan-500 bg-cyan-500/20 text-cyan-400 font-bold shadow-[0_0_8px_rgba(6,182,212,0.4)]"
                  : "border-white/15 text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Environmental Eco score badge */}
          <span
            className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-1 bg-white/5 backdrop-blur-md border ${product.ecoScore > 80 ? "border-emerald-500 text-emerald-400" : "border-slate-450 text-slate-350"}`}
            title={`Eco score: ${product.ecoScore}%`}
          >
            <Compass className="w-2.5 h-2.5" /> Eco:{product.ecoScore}
          </span>
        </div>

        {/* Future Prediction / Trending alert overlay */}
        {product.trendingScore > 85 && (
          <div className="absolute bottom-3 left-3 bg-fuchsia-500/10 backdrop-blur-sm border border-fuchsia-500/30 rounded px-2 py-0.5 flex items-center gap-1.5 shadow-[0_0_8px_rgba(217,70,239,0.2)] animate-pulse">
            <TrendingUp className="w-3 h-3 text-fuchsia-400" />
            <span className="text-[8px] font-mono font-extrabold uppercase text-fuchsia-400 tracking-widest">
              A.I. FUTURE TREND
            </span>
          </div>
        )}
      </div>

      {/* Description & Interactive Price Body */}
      <div className="p-4 flex-1 flex flex-col justify-between bg-gradient-to-b from-transparent to-black/60">
        <div>
          {/* Product Header */}
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
              {product.brand}
            </span>
            <div className="flex items-center gap-0.5 text-[10px] text-amber-400">
              <span>★</span>
              <span className="font-mono text-slate-300">{product.rating}</span>
            </div>
          </div>

          <h4 className="font-display font-medium text-sm text-slate-100 group-hover:text-cyan-400 transition-colors line-clamp-1 mb-2">
            {product.title}
          </h4>

          {/* AI summaries summary */}
          <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mb-3 h-8">
            {product.aiSummary}
          </p>

          {/* Pricing Grid */}
          <div className="bg-black/30 border border-white/5 rounded-2xl p-3 mb-4">
            <div className="flex items-end justify-between mb-1.5">
              <div className="flex flex-col">
                <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">
                  Market Price
                </span>
                <span className="text-base font-mono font-bold text-white text-glow-blue">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex flex-col items-end text-right">
                <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest line-through">
                  Historic Price
                </span>
                <span className="text-[11px] font-mono text-slate-400 line-through">
                  ₹{product.prevPrice.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* AI predicted outcome */}
            <div className="flex items-center justify-between text-[9px] border-t border-white/5 pt-1.5 text-slate-400 font-mono">
              <span>AI Target Forecast:</span>
              <span
                className={`font-bold ${product.futurePrice < product.price ? "text-emerald-450" : "text-fuchsia-450"}`}
                style={{
                  color:
                    product.futurePrice < product.price ? "#34d399" : "#e879f9",
                }}
              >
                ₹{product.futurePrice.toLocaleString("en-IN")} (
                {product.futurePrice < product.price ? "👇 Down" : "☝️ Up"})
              </span>
            </div>
          </div>
        </div>

        <div>
          {/* Core Analyzer badge */}
          <div
            className={`p-2 rounded-lg border text-[10px] font-mono flex items-center justify-between mb-3.5 ${ana.color}`}
          >
            <span className="font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> {ana.label}
            </span>
            <span className="opacity-80">{ana.description}</span>
          </div>

          {/* Action Row */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              disabled={product.stock === 0}
              className={`py-2 px-3 rounded-lg text-xs font-mono font-semibold tracking-wider text-center flex items-center justify-center gap-1.5 cursor-pointer transition-all ${product.stock === 0 ? "bg-slate-800/30 border border-white/5 text-slate-500 cursor-not-allowed" : "bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-400"}`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              {product.stock === 0 ? "OUT_GRID" : "SECURE_ITEM"}
            </button>

            {product.negotiable ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNegotiate(product);
                }}
                className="py-2 px-3 rounded-lg text-xs font-mono font-semibold tracking-wider text-center bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-450 cursor-pointer transition-all flex items-center justify-center gap-1"
                style={{ color: "#34d399" }}
              >
                <span>🗣️ NEGOTIATE</span>
              </button>
            ) : (
              <button
                className="py-2 px-3 rounded-lg text-xs font-mono font-semibold tracking-wider text-center bg-slate-900 border border-white/10 text-slate-400 cursor-not-allowed flex items-center justify-center gap-1"
                disabled
                title="Firm base margins enforced"
              >
                <span>🔒 FIRM PRICE</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
