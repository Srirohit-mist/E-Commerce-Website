import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileLock, Eye, EyeOff, KeyRound, AlertCircle } from "lucide-react";

// Initial pre-seeded accounts for easy testing and evaluation
const PRESEEDED_ACCOUNTS = [
  {
    profile: {
      name: "Runner_X9",
      email: "runner@nexus.io",
      loyaltyTier: "Omni-Class Elite",
      preferredCategories: ["Electronics", "Gaming"],
      mood: "aggressive cybernetic focus",
      priceAlerts: [],
    },
    passwordHash: "password",
  },
  {
    profile: {
      name: "Cypher_Net",
      email: "operator@nexus.io",
      loyaltyTier: "Gold Operator",
      preferredCategories: ["Smart Home", "Fitness"],
      mood: "analytical state of relaxation",
      priceAlerts: [],
    },
    passwordHash: "password",
  },
];

export default function LoginPortal({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorStatus, setErrorStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  // Initialize accounts DB in localStorage if not exists
  const getStoredAccounts = () => {
    const data = localStorage.getItem("nexus_registered_accounts");
    if (!data) {
      localStorage.setItem(
        "nexus_registered_accounts",
        JSON.stringify(PRESEEDED_ACCOUNTS),
      );
      return PRESEEDED_ACCOUNTS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return PRESEEDED_ACCOUNTS;
    }
  };

  const saveAccounts = (accounts) => {
    localStorage.setItem("nexus_registered_accounts", JSON.stringify(accounts));
  };

  const handleAuthentication = (e) => {
    e.preventDefault();
    setErrorStatus(null);
    setLoading(true);

    if (!email || !password) {
      setErrorStatus("All fields are required to secure grid entry.");
      setLoading(false);
      return;
    }

    if (isRegister && !username) {
      setErrorStatus("Provide a designation profile name (username).");
      setLoading(false);
      return;
    }

    setTimeout(() => {
      const accounts = getStoredAccounts();

      if (isRegister) {
        // Sign-Up registration flow
        const exists = accounts.some(
          (acc) => acc.profile.email.toLowerCase() === email.toLowerCase(),
        );
        if (exists) {
          setErrorStatus(
            "This cognitive mapping email has already registered a grid ledger.",
          );
          setLoading(false);
          return;
        }

        // Setup a beautiful new UserProfile
        const newProfile = {
          name: username,
          email: email.toLowerCase(),
          loyaltyTier: "Bronze Client",
          preferredCategories: ["Electronics"],
          mood: "newly calibrated focus index",
          priceAlerts: [],
        };

        const updatedAccounts = [
          ...accounts,
          { profile: newProfile, passwordHash: password },
        ];
        saveAccounts(updatedAccounts);
        onLoginSuccess(newProfile);
      } else {
        // Sign-In authenticating flow
        const account = accounts.find(
          (acc) => acc.profile.email.toLowerCase() === email.toLowerCase(),
        );
        if (!account || account.passwordHash !== password) {
          setErrorStatus(
            "Invalid authentication decrypt hash or unrecognized profile ledger ID.",
          );
          setLoading(false);
          return;
        }
        onLoginSuccess(account.profile);
      }
      setLoading(false);
    }, 850);
  };

  const loadQuickAccount = (quickAcc) => {
    setErrorStatus(null);
    setLoading(true);
    setTimeout(() => {
      onLoginSuccess(quickAcc.profile);
      setLoading(false);
    }, 500);
  };

  return (
    <div
      className="min-h-[85vh] flex items-center justify-center py-12 px-4 relative z-10"
      id="nexus-login-portal-section"
    >
      <div className="absolute top-[-50px] left-[-50px] w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-50px] right-[-50px] w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md p-8 rounded-[36px] bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.5)] flex flex-col relative overflow-hidden"
      >
        {/* Decorative holographic accent lines */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-purple-600"></div>

        {/* Portal Header */}
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-fuchsia-600 items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)] mb-4">
            <FileLock className="w-7 h-7 text-white" />
          </div>
          <h2 className="font-display font-black text-2xl tracking-wide text-white uppercase flex items-center justify-center gap-2">
            NEXUS <span className="text-cyan-400 italic">GATEWAY</span>
          </h2>
          <p className="font-mono text-[9px] text-[#d946ef] tracking-widest uppercase font-extrabold mt-1">
            {isRegister
              ? "Calibrate Identity Ledger Link"
              : "GRID IDENTITY VERIFICATION"}
          </p>
        </div>

        {/* Action Toggle Tab */}
        <div className="flex bg-black/45 border border-white/5 rounded-full p-1 mb-6">
          <button
            onClick={() => {
              setIsRegister(false);
              setErrorStatus(null);
            }}
            className={`flex-1 py-2 text-xs font-mono font-bold uppercase rounded-full transition-all cursor-pointer ${
              !isRegister
                ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Access Connection
          </button>
          <button
            onClick={() => {
              setIsRegister(true);
              setErrorStatus(null);
            }}
            className={`flex-1 py-2 text-xs font-mono font-bold uppercase rounded-full transition-all cursor-pointer ${
              isRegister
                ? "bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Spawn Identity
          </button>
        </div>

        {/* Error Signal Feedback */}
        <AnimatePresence mode="wait">
          {errorStatus && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl flex gap-2.5 items-center text-red-200 text-[11px] font-mono leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorStatus}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Authentication submission form */}
        <form onSubmit={handleAuthentication} className="space-y-4">
          {isRegister && (
            <div>
              <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                Avatar Profile designation
              </label>
              <input
                type="text"
                placeholder="e.g. Runner_X9"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/40 transition-all font-mono"
              />
            </div>
          )}

          <div>
            <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
              Email Address ledger ID
            </label>
            <input
              type="email"
              placeholder="e.g. runner@nexus.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/40 transition-all font-mono"
            />
          </div>

          <div>
            <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
              Decryption Authentication Key
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password hash..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/40 transition-all font-mono"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 p-0.5 text-slate-550 hover:text-slate-300"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4 text-slate-400" />
                ) : (
                  <Eye className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-600 hover:opacity-90 font-mono text-xs font-black uppercase text-white rounded-xl transition-all cursor-pointer shadow-[0_4px_15px_rgba(6,182,212,0.3)] hover:scale-[1.01] flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.4s]"></span>
              </span>
            ) : (
              <>
                <KeyRound className="w-4 h-4" />
                {isRegister ? "Calibrate Ledger" : "Initialize Link Link"}
              </>
            )}
          </button>
        </form>

        {/* Quick Launch / Sandbox Seeds */}
        <div className="mt-8 pt-6 border-t border-white/5 space-y-3">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold text-center">
            🌌 TESTBED COGNITIVE CHANNELS
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            {getStoredAccounts()
              .slice(0, 2)
              .map((acc, index) => (
                <button
                  key={index}
                  onClick={() => loadQuickAccount(acc)}
                  className="p-3 bg-[#020205]/40 border border-white/5 hover:border-cyan-500/30 rounded-xl text-[10px] font-mono text-left cursor-pointer hover:bg-white/5 transition-all text-slate-350"
                >
                  <div className="font-bold text-white truncate">
                    {acc.profile.name}
                  </div>
                  <div className="text-slate-450 truncate scale-95 origin-left">
                    {acc.profile.email}
                  </div>
                  <div className="text-cyan-400 mt-1 text-[9px] truncate font-extrabold">
                    {acc.profile.loyaltyTier}
                  </div>
                </button>
              ))}
          </div>
          <p className="text-[9px] text-slate-450 font-mono text-center leading-relaxed italic text-slate-500">
            Click any sandbox seed above to login instantly with ready-made
            profile variables.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
