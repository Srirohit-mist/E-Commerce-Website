import { Sparkles, ShoppingBag, Plus, Sparkle } from "lucide-react";

export default function VirtualOutfitAssistant({
  product,
  catalog,
  onProductSelect,
  onAddToCart,
}) {
  // Select matching items from the catalog based on ID pairings or same category
  const outfitCombinations = catalog
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.price > 400),
    )
    .slice(0, 3);

  // Summarize complete price for outfit package discount
  const getOutfitPackageDiscountedPrice = () => {
    const sum =
      product.price +
      outfitCombinations.reduce((acc, curr) => acc + curr.price, 0);
    return {
      originalSum: sum,
      bundleSum: Math.round(sum * 0.88), // 12% off Bundle Discount!
    };
  };

  const pack = getOutfitPackageDiscountedPrice();

  return (
    <div
      className="p-5 bg-cyber-dark/85 rounded-2xl border border-white/5 relative overflow-hidden"
      id={`nexus-combos-${product.id}`}
    >
      {/* Background neon grid flare */}
      <div className="absolute inset-0 bg-radial from-neon-blue/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-neon-blue animate-pulse" />
          <h4 className="font-display font-medium text-xs text-slate-200 uppercase tracking-widest">
            NEXUS Outfit & Accessory pairing AI
          </h4>
        </div>
        <div className="text-[10px] font-mono text-neon-blue bg-neon-blue/10 px-2 py-0.5 rounded border border-neon-blue/30">
          BUNDLE DISCOUNT ACTIVE (-12%)
        </div>
      </div>

      <p className="text-[11px] text-slate-400 font-mono mb-4 leading-relaxed">
        Our matching system has calculated the following high-resonance tactical
        combinations for{" "}
        <span className="text-white font-bold">{product.title}</span>:
      </p>

      {/* Main product + companion grid list */}
      <div className="space-y-3">
        {/* Active Product */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex gap-3 items-center">
          <img
            src={product.imageUrl}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="w-12 h-12 rounded-lg object-cover border border-white/10"
          />
          <div className="flex-1 min-w-0 font-mono text-xs">
            <span className="text-[9px] text-slate-500 uppercase tracking-widest block">
              Anchor Item
            </span>
            <h5 className="font-semibold text-slate-200 truncate">
              {product.title}
            </h5>
            <span className="text-neon-blue font-bold">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          </div>
          <Sparkle className="w-4 h-4 text-neon-blue animate-spin [animation-duration:8s]" />
        </div>

        {/* Dynamic accessory linkages */}
        {outfitCombinations.map((a, idx) => (
          <div key={idx} className="relative">
            {/* Connection Link graphic */}
            <div className="absolute left-[24px] -top-3 w-0.5 h-3 bg-dashed border-l border-neon-blue/40"></div>

            <div
              onClick={() => onProductSelect(a)}
              className="p-3 rounded-xl bg-cyber-dark hover:border-neon-blue/30 border border-white/5 flex gap-3 items-center cursor-pointer hover:bg-slate-900 duration-200"
            >
              <img
                src={a.imageUrl}
                alt={a.title}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-lg object-cover border border-white/10"
              />
              <div className="flex-1 min-w-0 font-mono text-xs">
                <span className="text-[9px] text-neon-purple uppercase tracking-widest block">
                  AI ACCESSORY COMBINATION
                </span>
                <h5 className="font-semibold text-slate-200 truncate group-hover:text-neon-blue">
                  {a.title}
                </h5>
                <span className="text-slate-200">
                  ₹{a.price.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(a);
                }}
                className="p-1.5 rounded-lg border border-neon-blue/40 text-neon-blue bg-neon-blue/5 hover:bg-neon-blue/25 transition-all cursor-pointer"
                title="Add Accessory to Cart"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bundle pricing summary layout */}
      <div className="mt-5 p-4 bg-slate-900 rounded-xl border border-white/5 font-mono flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="text-center md:text-left">
          <span className="text-[9px] text-slate-500 uppercase tracking-widest block">
            Consolidated Bundle Price (Checked Pack)
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-sm text-slate-400 line-through">
              ₹{pack.originalSum.toLocaleString("en-IN")}
            </span>
            <span className="text-base font-bold text-neon-green text-glow-green">
              ₹{pack.bundleSum.toLocaleString("en-IN")}
            </span>
            <span className="text-[9px] font-bold text-neon-green bg-green-500/10 px-1 py-0.5 rounded">
              Save ₹
              {(pack.originalSum - pack.bundleSum).toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <button
          onClick={() => {
            onAddToCart(product);
            outfitCombinations.forEach((a) => onAddToCart(a));
          }}
          className="w-full md:w-auto py-2 px-4 rounded-xl text-xs font-bold text-white bg-radial from-neon-purple to-neon-blue hover:from-neon-purple hover:to-cyan-400 shadow-[0_0_15px_rgba(18bd,0,255,0.25)] flex items-center justify-center gap-2 transition-all cursor-pointer border border-neon-blue/30"
        >
          <ShoppingBag className="w-4 h-4" /> SECURE TOTAL BUNDLE
        </button>
      </div>
    </div>
  );
}
