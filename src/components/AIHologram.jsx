import { motion } from "motion/react";
import { Cpu, Sparkles, Activity } from "lucide-react";

export default function AIHologram({ status, onClick, message }) {
  const getStatusColor = () => {
    switch (status) {
      case "computing":
        return "border-neon-purple text-neon-purple shadow-[0_0_20px_rgba(189,0,255,0.4)]";
      case "speaking":
        return "border-neon-pink text-neon-pink shadow-[0_0_20px_rgba(255,0,127,0.4)]";
      case "listening":
        return "border-neon-green text-neon-green shadow-[0_0_20px_rgba(57,255,20,0.4)]";
      default:
        return "border-neon-blue text-neon-blue shadow-[0_0_20px_rgba(0,240,255,0.4)]";
    }
  };

  const getStatusLabel = () => {
    switch (status) {
      case "computing":
        return "AI_THINKING_COMPUTATIONAL_VECTORS";
      case "speaking":
        return "AUDIO_SYNTH_GRID_OUT";
      case "listening":
        return "USER_PHONETIC_CAPTURE_ON";
      default:
        return "NEXUS_CORE_A_I_STANDBY";
    }
  };

  return (
    <div
      onClick={onClick}
      className="relative flex flex-col items-center justify-center p-6 rounded-2xl cursor-pointer hover:scale-105 transition-all duration-500 group"
      id="nexus-hologram-console"
    >
      {/* Interactive Scanline & Grid Glow Backing */}
      <div className="absolute inset-0 rounded-2xl bg-radial from-neon-blue/10 via-transparent to-transparent opacity-60 pointer-events-none group-hover:opacity-90 transition-opacity"></div>

      {/* Outer Rotating Futuristic Rings */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className={`absolute inset-0 rounded-full border-2 border-dashed opacity-40 ${getStatusColor()}`}
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className={`absolute inset-4 rounded-full border border-double opacity-25 ${getStatusColor()}`}
        />

        {/* Core AI Hologram Orb */}
        <motion.div
          animate={
            status === "computing"
              ? {
                  scale: [1, 1.12, 1],
                  opacity: [0.8, 1, 0.8],
                }
              : status === "speaking"
                ? {
                    scale: [1, 1.05, 1.15, 1],
                    borderRadius: ["50%", "45%", "52%", "50%"],
                  }
                : {
                    scale: [1, 1.04, 1],
                  }
          }
          transition={{
            duration: status === "computing" ? 1.5 : 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`w-32 h-32 rounded-full border-2 flex flex-col items-center justify-center bg-cyber-dark/80 backdrop-blur-md relative overflow-hidden ${getStatusColor()}`}
        >
          {/* Hologram Scanner line effect */}
          <motion.div
            animate={{ translateY: ["-100%", "100%", "-100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-1 bg-neon-blue/50 blur-[2px] opacity-75"
          />

          {status === "computing" && (
            <Cpu className="w-10 h-10 animate-pulse text-neon-purple" />
          )}
          {status === "speaking" && (
            <Activity className="w-10 h-10 animate-bounce text-neon-pink" />
          )}
          {status === "listening" && (
            <div className="flex gap-1 items-center justify-center h-10">
              <motion.span
                animate={{ height: [8, 24, 8] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
                className="w-1 bg-neon-green rounded-full h-4"
              ></motion.span>
              <motion.span
                animate={{ height: [12, 32, 12] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: 0.3 }}
                className="w-1 bg-neon-green rounded-full h-6"
              ></motion.span>
              <motion.span
                animate={{ height: [8, 24, 8] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: 0.5 }}
                className="w-1 bg-neon-green rounded-full h-4"
              ></motion.span>
            </div>
          )}
          {status === "idle" && (
            <Sparkles className="w-10 h-10 text-neon-blue animate-pulse" />
          )}

          {/* Micro telemetry indicator */}
          <span className="text-[9px] font-mono tracking-widest mt-2 uppercase opacity-75">
            {status}
          </span>
        </motion.div>
      </div>

      {/* Floating System State Label */}
      <div className="mt-4 flex flex-col items-center">
        <div className="flex items-center gap-1.5 px-3 py-1 bg-cyber-dark/60 rounded-full border border-white/5 shadow-inner">
          <span
            className={`w-1.5 h-1.5 rounded-full animate-ping ${status === "listening" ? "bg-neon-green" : status === "speaking" ? "bg-neon-pink" : status === "computing" ? "bg-neon-purple" : "bg-neon-blue"}`}
          ></span>
          <span className="font-mono text-[9px] text-slate-400 tracking-widest">
            {getStatusLabel()}
          </span>
        </div>
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 text-xs text-slate-300 text-center max-w-sm px-4 italic leading-relaxed"
          >
            "{message}"
          </motion.p>
        )}
      </div>
    </div>
  );
}
