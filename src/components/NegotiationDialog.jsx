import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, ShieldAlert, Cpu, Check, UserCheck } from "lucide-react";

export default function NegotiationDialog({
  product,
  isOpen,
  onClose,
  userLoyalty,
  onAgreement,
}) {
  const [userBid, setUserBid] = useState("");
  const [isComputing, setIsComputing] = useState(false);
  const [rounds, setRounds] = useState([]);
  const [agreementPrice, setAgreementPrice] = useState(null);
  const [activeAiOffer, setActiveAiOffer] = useState(null);

  const feedRef = useRef(null);

  // Initialize dialogue with welcome offer when opened
  useEffect(() => {
    if (product && isOpen) {
      setAgreementPrice(null);
      setActiveAiOffer(product.price);
      setRounds([
        {
          sender: "ai",
          message: `Price Negotiation Protocols authorized. Product: "${product.title}" (Original Listing: $${product.price} Credits). I am the pricing sub-cortex of NEXUS. What is your initial procurement offer?`,
        },
      ]);
    }
  }, [product, isOpen]);

  // Scroll to bottom of dialogue feed
  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [rounds, isComputing]);

  if (!product || !isOpen) return null;

  const handleDispatchBid = async () => {
    const parsedBid = parseFloat(userBid);
    if (isNaN(parsedBid) || parsedBid <= 0) return;

    // Register User Bid bubble
    const userMsg = `I offer $${parsedBid} Credits for this item.`;
    setRounds((prev) => [
      ...prev,
      { sender: "user", message: userMsg, price: parsedBid },
    ]);
    setUserBid("");
    setIsComputing(true);

    try {
      // Connect to server api
      const res = await fetch("/api/gemini/negotiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          userOffer: parsedBid,
          history: rounds.map((r) => ({ sender: r.sender, text: r.message })),
          userLoyalty,
        }),
      });
      const data = await res.json();

      setIsComputing(false);

      if (data.accepted) {
        setAgreementPrice(data.counterOffer);
        setActiveAiOffer(data.counterOffer);
        setRounds((prev) => [
          ...prev,
          {
            sender: "ai",
            message:
              data.message ||
              `OFFER INTEGRITY SIGNATURE ACCEPTED: $${data.counterOffer} Creds registered. Deal locked!`,
            price: data.counterOffer,
          },
        ]);
      } else {
        setActiveAiOffer(data.counterOffer);
        setRounds((prev) => [
          ...prev,
          {
            sender: "ai",
            message:
              data.message ||
              `Bid of $${parsedBid} rejected. Pricing nodes require minimum margin thresholds. Proposing counter-compromise limit of $${data.counterOffer}.`,
            price: data.counterOffer,
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      setIsComputing(false);
      setRounds((prev) => [
        ...prev,
        {
          sender: "ai",
          message:
            "Grid connection failure, transaction aborted. Recalculating vector base...",
        },
      ]);
    }
  };

  const handleAcceptDeal = () => {
    if (activeAiOffer) {
      onAgreement(product, activeAiOffer);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.93, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.93, opacity: 0 }}
          className="relative w-full max-w-3xl h-[560px] rounded-[32px] bg-white/5 backdrop-blur-xl border border-white/10 flex flex-col md:flex-row overflow-hidden shadow-2xl"
          id="nexus-bidding-interface-panel"
        >
          {/* Left Panel: Static Specs and target matrix */}
          <div className="w-full md:w-2/5 p-5 bg-black/40 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400 font-bold">
                  ACTIVE BARGAIN INTERFACE
                </span>
              </div>

              <div className="flex gap-3 mb-4">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover border border-white/10"
                />

                <div>
                  <h4 className="text-xs font-display font-bold text-slate-350">
                    {product.brand}
                  </h4>
                  <h3 className="text-sm font-semibold text-slate-100 line-clamp-2">
                    {product.title}
                  </h3>
                </div>
              </div>

              {/* Bidding metrics list */}
              <div className="space-y-2 mt-4 text-[11px] font-mono">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">Broker Listed Price:</span>
                  <span className="text-slate-200 font-bold">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">
                    A.I. Rock Bottom Limit:
                  </span>
                  <span className="text-fuchsia-400 font-bold">
                    ₹{product.bestHistoricPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">My Loyalty Status:</span>
                  <span className="text-cyan-400 font-bold flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5" /> {userLoyalty}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">Cargo Supply Level:</span>
                  <span
                    className={`font-bold ${product.stock < 10 ? "text-fuchsia-400" : "text-emerald-400"}`}
                  >
                    {product.stock} Units
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Interactive Bidding visual guide */}
            <div className="mt-6 bg-black/30 p-3 rounded-[16px] border border-white/10 text-[10px] font-mono leading-relaxed text-slate-400">
              <div className="flex items-center gap-1.5 text-amber-400 mb-1.5 font-bold">
                <ShieldAlert className="w-4 h-4" /> BARGAINING RESTRAINTS
              </div>
              <p>
                The pricing matrix evaluates dynamic cargo weight, user status,
                and daily trend scores. Submit competitive bids close to
                historic valleys to guarantee system unlock.
              </p>
            </div>
          </div>

          {/* Right Panel: Active Chat negotiation feed */}
          <div className="flex-1 flex flex-col justify-between bg-black/10">
            {/* Header */}
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-black/25">
              <div className="flex items-center gap-2">
                <Cpu className="w-4.5 h-4.5 text-emerald-400 animate-pulse" />
                <span className="text-xs font-display font-medium text-slate-100 tracking-wider">
                  PRICING_SUB_CORTEX_AI
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded bg-white/5 hover:bg-white/10 transition-colors text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Negotiation Conversation Dialog Feed */}
            <div ref={feedRef} className="flex-1 p-4 overflow-y-auto space-y-4">
              {rounds.map((round, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${round.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <span className="text-[8px] font-mono text-slate-500 mb-1">
                    {round.sender === "user"
                      ? "CLIENT BIDDER"
                      : "NEXUS COGNITION"}
                  </span>
                  <div
                    className={`p-3 max-w-[90%] rounded-xl text-xs font-mono leading-relaxed border ${round.sender === "user" ? "bg-fuchsia-500/10 border-fuchsia-500/25 text-fuchsia-100 rounded-tr-none" : "bg-emerald-500/10 border-emerald-500/20 text-emerald-100 rounded-tl-none"}`}
                  >
                    <p>{round.message}</p>
                    {round.price && (
                      <div className="mt-2 pt-1 border-t border-white/5 text-[9px] text-slate-450 text-right">
                        CREDIT LOG VALUE: ${round.price}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isComputing && (
                <div className="flex flex-col items-start">
                  <span className="text-[8px] font-mono text-slate-500 mb-1">
                    Analyzing Profit Matrix...
                  </span>
                  <div className="p-3 bg-emerald-500/10 text-slate-300 border border-emerald-350/25 rounded-xl rounded-tl-none text-xs flex items-center gap-1.5 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-450 animate-ping"></span>
                    <span>RUNNING COMPROMISE EQUATIONS...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Action Console */}
            <div className="p-4 bg-transparent border-t border-white/10">
              {/* If Agreement reached or Active proposal exists */}
              <div className="flex gap-2 items-center mb-3">
                {activeAiOffer && (
                  <div className="text-[11px] font-mono flex-1 bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 rounded-xl flex items-center justify-between text-emerald-400">
                    <span>Active Standing compromise Offer:</span>
                    <span className="font-extrabold text-[#10b981] text-glow-green">
                      ₹{activeAiOffer.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
                {activeAiOffer && (
                  <button
                    onClick={handleAcceptDeal}
                    className="p-2 py-2.5 bg-[#10b981]/15 hover:bg-[#10b981]/30 border border-[#10b981]/40 text-[#10b981] font-mono text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
                  >
                    <Check className="w-4 h-4" /> LOCK DEAL
                  </button>
                )}
              </div>

              {agreementPrice === null && (
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="number"
                      placeholder="Input bid amount in credits..."
                      value={userBid}
                      onChange={(e) => setUserBid(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleDispatchBid()
                      }
                      disabled={isComputing}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-full text-xs font-mono text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/40 transition-all pr-4"
                    />
                  </div>
                  <button
                    onClick={handleDispatchBid}
                    disabled={isComputing || !userBid}
                    className="p-2.5 bg-neon-green/20 hover:bg-neon-green/40 border border-neon-green/50 text-neon-green rounded-xl transition-all cursor-pointer shadow-[0_0_10px_rgba(57,255,20,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
