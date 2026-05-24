import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageSquare,
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  HelpCircle,
  ArrowRight,
  ArrowLeftRight,
} from "lucide-react";

export default function AIChatbot({
  currentProduct,
  onProductSelect,
  onTabChange,
  onSearch,
  userName,
  products = [],
  onAddCompareProducts,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  // Initialize with a beautiful dynamic greeting containing the user's name
  useEffect(() => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const nameToUse = userName || "Guest Product Operator";
    setChatHistory([
      {
        sender: "nexus",
        text: `Greetings, ${nameToUse}! Welcome to the NEXUS Shopping Hub. I am Nexus, your advanced, context-aware artificial intelligence.

I'm here to provide premium assistance on your journey. Feel free to ask me to:
• Compare tech specs and device details
• Recommend styled combinations and products
• Search the catalog for custom items or categories
• Initiate real-time bargaining sessions on qualifying products

How can I assist you today?`,
        time: timestamp,
      },
    ]);
  }, [userName]);
  const [isLobeActive, setIsLobeActive] = useState(false);
  const [voiceReadOut, setVoiceReadOut] = useState(false);
  const [recognitionActive, setRecognitionActive] = useState(false);

  const listEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (listEndRef.current) {
      listEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, isOpen]);

  // Handle Speech Recognition setup on component load
  useEffect(() => {
    const speechWindow = window;
    const SpeechClass =
      speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (SpeechClass) {
      const rec = new SpeechClass();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onstart = () => {
        setRecognitionActive(true);
      };

      rec.onend = () => {
        setRecognitionActive(false);
      };

      rec.onerror = () => {
        setRecognitionActive(false);
      };

      rec.onresult = (e) => {
        const resultString = e.results[0][0].transcript;
        if (resultString) {
          setMessage(resultString);
          handleTriggerSend(resultString);
        }
      };

      recognitionRef.current = rec;
    }
  }, []);

  // AI voice synthesizer response
  const speakVoiceReply = (txt) => {
    if (!voiceReadOut) return;
    try {
      window.speechSynthesis.cancel();
      // Clean markdown bold symbols and emojis
      const cleaned = txt
        .replace(/[\*#_`~]/g, "")
        .replace(
          /[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g,
          "",
        );
      const utterance = new SpeechSynthesisUtterance(cleaned.substring(0, 160));
      // Try to find a cool, cyber-like English voice (typically Google UK or similar)
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(
        (v) => v.lang.includes("en-US") || v.lang.includes("en-GB"),
      );
      if (preferred) utterance.voice = preferred;
      utterance.rate = 1.05;
      utterance.pitch = 0.95;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech Synthesis error:", e);
    }
  };

  const handleTriggerSend = async (customText) => {
    const textToSend = customText || message;
    if (!textToSend.trim()) return;

    // Add user message
    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const userMsg = { sender: "user", text: textToSend, time: timestamp };
    setChatHistory((prev) => [...prev, userMsg]);
    if (!customText) setMessage("");
    setIsLobeActive(true);

    try {
      // Direct post to backend Gemini chatbot API proxy
      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory.map((h) => ({
            sender: h.sender,
            message: h.text,
          })),
          currentProduct,
        }),
      });
      const data = await res.json();
      const systemReply = {
        sender: "nexus",
        text:
          data.text ||
          "Connection glitch inside central core. Rerouting sub-networks...",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      // Check if products comparison was requested or mentioned
      const isCompareDiscussion =
        textToSend.toLowerCase().includes("compare") ||
        textToSend.toLowerCase().includes("versus") ||
        textToSend.toLowerCase().includes("vs") ||
        (data.text &&
          (data.text.toLowerCase().includes("compare") ||
            data.text.toLowerCase().includes("comparison") ||
            data.text.toLowerCase().includes("versus") ||
            data.text.toLowerCase().includes("vs")));

      if (isCompareDiscussion) {
        // Detect which products from the catalog are mentioned in either the user source message or system reply
        const combinedTexts = (
          textToSend +
          " " +
          (data.text || "")
        ).toLowerCase();
        const detectedProds = [];
        for (const p of products) {
          const titleWords = p.title
            .toLowerCase()
            .split(/\s+/)
            .filter(
              (w) =>
                w.length > 2 && w !== "pro" && w !== "plus" && w !== "with",
            );
          const brandLower = p.brand.toLowerCase();
          let matched = false;
          // Check if full title is mentioned
          if (combinedTexts.includes(p.title.toLowerCase())) {
            matched = true;
          } else if (combinedTexts.includes(brandLower)) {
            // Check if brand is matched AND any significant title words are matched
            const score = titleWords.filter((word) =>
              combinedTexts.includes(word),
            ).length;
            if (score >= 1) {
              matched = true;
            }
          }
          if (matched) {
            detectedProds.push(p);
          }
        }
        if (detectedProds.length > 0) {
          systemReply.detectedProducts = detectedProds.slice(0, 4); // limit to max 4 to fit clean UI
        }
      }

      setChatHistory((prev) => [...prev, systemReply]);

      // Handle custom client-side triggers if user asked to "go to checkout", "search for X" on browser context!
      const normInput = textToSend.toLowerCase();
      if (
        normInput.includes("go to cart") ||
        normInput.includes("view cart") ||
        normInput.includes("checkout")
      ) {
        if (onTabChange) onTabChange("cart");
      } else if (
        normInput.includes("show dynamic dashboard") ||
        normInput.includes("ai dashboard") ||
        normInput.includes("control center")
      ) {
        if (onTabChange) onTabChange("dashboard");
      } else if (
        normInput.includes("search for") ||
        normInput.includes("shop for")
      ) {
        // Extract what's after "search for"
        const parts = normInput.split("search for");
        if (parts[1] && onSearch) {
          const st = parts[1].trim().replace(/[.\?]/g, "");
          onSearch(st);
          if (onTabChange) onTabChange("products");
        }
      } else if (
        normInput.includes("view products") ||
        normInput.includes("show products") ||
        normInput.includes("go to shop")
      ) {
        if (onTabChange) onTabChange("products");
      }

      speakVoiceReply(systemReply.text);
    } catch (err) {
      console.error(err);
      setChatHistory((prev) => [
        ...prev,
        {
          sender: "nexus",
          text: "My neural grid reports an error. Fallback logs show database packet collisions. Try again shortly.",
          time: timestamp,
        },
      ]);
    } finally {
      setIsLobeActive(false);
    }
  };

  const toggleVoiceRecognition = () => {
    if (!recognitionRef.current) {
      alert(
        "Holographic phonetic capture is not fully supported in this browser. Try Google Chrome.",
      );
      return;
    }
    if (recognitionActive) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const triggerSuggestion = (sug) => {
    handleTriggerSend(sug);
  };

  return (
    <>
      {/* 1. Floating Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#06b6d4] to-[#d946ef] text-white shadow-[0_0_20px_rgba(6,182,212,0.5)] cursor-pointer border border-white/20"
        id="nexus-chatbot-trigger-btn"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageSquare className="w-6 h-6" />
        )}
        {isLobeActive && (
          <span className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 rounded-full animate-ping"></span>
        )}
      </motion.button>

      {/* 2. Floating Sliding Chat Console */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-40 w-[420px] max-w-[calc(100vw-32px)] h-[580px] rounded-[32px] bg-white/5 backdrop-blur-xl border border-white/10 flex flex-col overflow-hidden shadow-2xl"
            id="nexus-shopping-assistant-console"
          >
            {/* Header */}
            <div className="p-4 bg-white/5 border-b border-white/10 flex items-center justify-between backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8 rounded-full bg-black/40 border border-[#06b6d4] flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5 text-[#06b6d4] animate-pulse" />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-550"
                    style={{ backgroundColor: "#10b981" }}
                  ></span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm tracking-wider text-white">
                    NEXUS COGNITIVE CORE
                  </h3>
                  <p className="text-[9px] font-mono tracking-widest text-slate-400">
                    V.1.08_ASSISTANT_AI
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Voice Readout Toggle */}
                <button
                  onClick={() => setVoiceReadOut(!voiceReadOut)}
                  className={`p-1.5 rounded-md border transition-all ${voiceReadOut ? "border-fuchsia-500/50 text-fuchsia-400 bg-fuchsia-500/10" : "border-white/5 text-slate-400 hover:text-white"}`}
                  title={
                    voiceReadOut
                      ? "AI Voice Reply active"
                      : "AI Voice Reply muted"
                  }
                >
                  {voiceReadOut ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-md border border-white/5 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Chat Feed */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-transparent to-black/40 relative">
              {chatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-1 text-[9px] font-mono text-slate-400 mb-1">
                    <span>
                      {msg.sender === "user"
                        ? "Client Operator"
                        : "NEXUS Network"}
                    </span>
                    <span>•</span>
                    <span>{msg.time}</span>
                  </div>
                  <div
                    className={`p-3 max-w-[85%] rounded-2xl text-xs leading-relaxed border ${msg.sender === "user" ? "bg-fuchsia-500/20 text-fuchsia-100 border-fuchsia-600/30 rounded-tr-none" : "bg-cyan-500/10 text-cyan-100 border-cyan-500/30 rounded-tl-none"}`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>

                  {msg.sender === "nexus" &&
                    msg.detectedProducts &&
                    msg.detectedProducts.length > 0 && (
                      <div className="mt-2.5 p-3 rounded-2xl bg-black/40 border border-cyan-500/20 max-w-[85%] space-y-2 flex flex-col items-stretch self-start">
                        <div className="flex items-center gap-1.5">
                          <ArrowLeftRight className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                          <span className="text-[9px] font-mono tracking-wider font-semibold text-cyan-300 uppercase">
                            COMPARISON PLATFORM DETECTED
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono leading-relaxed">
                          Detected specs to analyze:
                          <ul className="list-disc pl-4 mt-1 space-y-0.5 text-slate-300">
                            {msg.detectedProducts.map((p, i) => (
                              <li key={i} className="truncate">
                                {p.title}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <button
                          onClick={() => {
                            if (onAddCompareProducts && msg.detectedProducts) {
                              onAddCompareProducts(msg.detectedProducts);
                              if (onTabChange) onTabChange("comparison");
                              setIsOpen(false);
                            }
                          }}
                          className="w-full mt-1.5 py-1.5 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-white font-mono text-[9px] font-bold rounded-lg cursor-pointer transition-all uppercase flex items-center justify-center gap-1 shadow-[0_0_10px_rgba(6,182,212,0.35)] hover:scale-[1.02]"
                        >
                          <ArrowLeftRight className="w-3 h-3" />
                          RUN DIAGNOSTIC COMPARISON
                        </button>
                      </div>
                    )}
                </div>
              ))}

              {isLobeActive && (
                <div className="flex flex-col items-start">
                  <span className="text-[9px] font-mono text-slate-400 mb-1">
                    Analyzing Data Flux...
                  </span>
                  <div className="p-3 bg-cyan-500/10 text-slate-300 border border-white/5 rounded-2xl rounded-tl-none text-xs flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"></span>
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}

              <div ref={listEndRef}></div>
            </div>

            {/* Quick action grid */}
            <div className="px-4 py-2 border-t border-white/5 bg-transparent flex flex-wrap gap-1.5">
              <button
                onClick={() =>
                  triggerSuggestion(
                    "What are the best trending tech devices under ₹40,000?",
                  )
                }
                className="text-[10px] font-mono border border-cyan-500/30 px-2 py-1 rounded bg-cyan-500/5 text-cyan-350 hover:bg-cyan-500/15 transition-all flex items-center gap-1 shrink-0"
                style={{ color: "#22d3ee" }}
              >
                <Sparkles className="w-2.5 h-2.5 animate-pulse" /> Popular Tech
              </button>
              <button
                onClick={() =>
                  triggerSuggestion(
                    "Recommend a cyberpunk fashion aesthetic setup combo",
                  )
                }
                className="text-[10px] font-mono border border-fuchsia-500/30 px-2 py-1 rounded bg-fuchsia-500/5 text-fuchsia-300 hover:bg-fuchsia-500/15 transition-all flex items-center gap-1 shrink-0"
                style={{ color: "#e879f9" }}
              >
                <HelpCircle className="w-2.5 h-2.5" /> Cyber Fashion
              </button>
              <button
                onClick={() =>
                  triggerSuggestion(
                    "Explain how real-time AI price bargaining works",
                  )
                }
                className="text-[10px] font-mono border border-emerald-500/30 px-2 py-1 rounded bg-emerald-500/5 text-emerald-350 hover:bg-emerald-500/15 transition-all flex items-center gap-1 shrink-0"
                style={{ color: "#34d399" }}
              >
                <ArrowRight className="w-2.5 h-2.5" /> Bargain Protocol
              </button>
            </div>

            {/* Input Footer */}
            <div className="p-4 bg-transparent border-t border-white/10 flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder={
                    recognitionActive
                      ? "Listening..."
                      : "Message central sub-cortex..."
                  }
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTriggerSend()}
                  disabled={recognitionActive}
                  className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-full text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all pr-10"
                />

                {/* Voice Recognition toggle */}
                <button
                  onClick={toggleVoiceRecognition}
                  className={`absolute right-3 top-2.5 p-1 rounded-md transition-all ${recognitionActive ? "text-emerald-450 bg-emerald-550/20 scale-110" : "text-slate-400 hover:text-white"}`}
                  title="Spoken Commands microphone toggle"
                >
                  {recognitionActive ? (
                    <Mic className="w-4 h-4 animate-bounce" />
                  ) : (
                    <MicOff className="w-4 h-4" />
                  )}
                </button>
              </div>

              <button
                onClick={() => handleTriggerSend()}
                className="p-2.5 bg-cyan-500/15 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-400 rounded-full transition-all cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.2)]"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
