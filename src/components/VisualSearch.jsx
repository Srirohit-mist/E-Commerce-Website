import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, Sparkles, Upload, FileText, X } from "lucide-react";

export default function VisualSearch({ products, onProductSelect, onClose }) {
  const [selectedMockFile, setSelectedMockFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState([]);

  const mockPreloads = [
    {
      name: "Cybernetic Visgor Node",
      url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=150&q=80",
      cat: "Electronics",
    },
    {
      name: "Neon Synthetic Bomber",
      url: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=150&q=80",
      cat: "Fashion",
    },
    {
      name: "Ares VR Enclosure",
      url: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=150&q=80",
      cat: "Gaming",
    },
    {
      name: "Lumos Atmos Chamber",
      url: "https://images.unsplash.com/photo-1558002038-1055907df827?w=150&q=80",
      cat: "Smart Home",
    },
  ];

  const handleTriggerAnalysis = (url, category) => {
    setSelectedMockFile(url);
    setIsScanning(true);
    setResults([]);

    // Simulate 2s hologram scanner wave
    setTimeout(() => {
      setIsScanning(false);
      // Retrieve 4 items matching same category or metadata
      const matches = products
        .filter((p) => p.category.toLowerCase() === category.toLowerCase())
        .slice(0, 4);
      setResults(matches);
    }, 2000);
  };

  return (
    <div
      className="p-6 bg-cyber-dark/95 border border-neon-blue/30 rounded-2xl relative overflow-hidden scanline shadow-2xl"
      id="nexus-visual-matcher"
    >
      {/* Laser overlay sweep active when scanning */}
      <AnimatePresence>
        {isScanning && (
          <motion.div
            initial={{ top: 0 }}
            animate={{ top: "100%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-0 right-0 h-1.5 bg-neon-blue shadow-[0_0_15px_rgba(0,240,255,0.8)] z-20 pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="flex justify-between items-center mb-6 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Camera className="w-5 h-5 text-neon-blue animate-pulse" />
          <h3 className="font-display font-medium text-sm text-slate-100 uppercase tracking-widest">
            NEXUS VISUAL MATCHING COREGULATION
          </h3>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg border border-white/5 text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Terminal */}
        <div className="p-5 rounded-2xl border border-dashed border-white/10 bg-slate-900/45 text-center flex flex-col items-center justify-center relative cursor-pointer hover:border-neon-blue/40 duration-300">
          <Upload className="w-10 h-10 text-slate-500 mb-3" />
          <span className="font-mono text-xs text-slate-300 font-bold mb-1">
            IMAGE MATRIX UPLOAD
          </span>
          <p className="text-[10px] text-slate-500 max-w-xs leading-relaxed mb-4">
            Drag and drop custom product layout or telemetry PNG grid to parse
            matching Aether models immediately.
          </p>

          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider mb-3">
            Or choose a preloaded neural photo:
          </span>

          <div className="grid grid-cols-4 gap-2 w-full">
            {mockPreloads.map((preload, idx) => (
              <div
                key={idx}
                onClick={() => handleTriggerAnalysis(preload.url, preload.cat)}
                className={`relative rounded-lg overflow-hidden border cursor-pointer hover:border-neon-blue transition-all ${selectedMockFile === preload.url ? "border-neon-blue scale-105" : "border-white/5"}`}
                title={preload.name}
              >
                <img
                  src={preload.url}
                  alt={preload.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-12 object-cover object-center"
                />
                <span className="absolute inset-0 bg-cyber-dark/40 flex items-center justify-center text-[8px] font-mono font-bold text-center p-0.5 line-clamp-1">
                  {preload.cat}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scan Status & Alignments Display */}
        <div className="p-5 rounded-2xl bg-slate-950/80 border border-white/5 flex flex-col justify-center h-full min-h-48">
          {isScanning && (
            <div className="flex flex-col items-center justify-center gap-3 text-slate-400 font-mono text-xs h-full py-12">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-neon-blue border-dashed animate-spin"></span>
                <Sparkles className="w-5 h-5 text-neon-blue animate-pulse" />
              </div>
              <span className="text-glow-blue font-bold tracking-widest text-[10px]">
                READING CELLULAR PIXEL ARRAYS...
              </span>
              <p className="text-[9px] text-slate-500 text-center uppercase tracking-wider">
                Parsing categories / brands / dimensions
              </p>
            </div>
          )}

          {!isScanning && !selectedMockFile && (
            <div className="text-center py-12 text-slate-500 font-mono text-xs">
              <FileText className="w-8 h-8 mx-auto text-slate-600 mb-2" />
              <span>Awaiting visual sensory upload or pre-feed trigger.</span>
            </div>
          )}

          {!isScanning && selectedMockFile && results.length > 0 && (
            <div className="space-y-4">
              <span className="text-[10px] font-mono text-neon-green bg-neon-green/5 border border-neon-green/30 px-2 py-0.5 rounded uppercase tracking-wider font-bold">
                GRID REGISTER MATCHES LOCK [{results.length} found]
              </span>

              <div className="grid grid-cols-2 gap-3">
                {results.map((r, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      onProductSelect(r);
                      onClose();
                    }}
                    className="p-2 rounded-xl bg-cyber-dark hover:border-neon-blue/30 border border-white/5 flex gap-2 items-center cursor-pointer hover:bg-slate-900 transition-all"
                  >
                    <img
                      src={r.imageUrl}
                      alt={r.title}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0 font-mono">
                      <h4 className="text-[10px] text-slate-200 truncate font-semibold">
                        {r.title}
                      </h4>
                      <div className="flex justify-between items-center mt-0.5 text-[9px]">
                        <span className="text-neon-blue">
                          ₹{r.price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-slate-500 uppercase tracking-widest">
                          ECO:{r.ecoScore}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
