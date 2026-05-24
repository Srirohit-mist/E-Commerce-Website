import { useState, useEffect } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  Smile,
  Frown,
  ClipboardCheck,
} from "lucide-react";

export default function ReviewAnalyzer({ product }) {
  const [report, setReport] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const fetchAnalysisData = async () => {
      setIsAnalyzing(true);
      try {
        const res = await fetch("/api/products/review-analysis", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId: product.id }),
        });
        const data = await res.json();
        setReport(data);
      } catch (err) {
        console.error("Failed to analyze sentiment matrix", err);
      } finally {
        setIsAnalyzing(false);
      }
    };

    if (product) {
      fetchAnalysisData();
    }
  }, [product]);

  return (
    <div
      className="p-5 bg-cyber-dark/80 rounded-2xl border border-white/5 relative overflow-hidden"
      id={`nexus-sentiment-report-${product.id}`}
    >
      {/* Background neon grid flare */}
      <div className="absolute inset-0 bg-radial from-neon-purple/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-neon-purple animate-pulse" />
          <h4 className="font-display font-medium text-xs text-slate-200 uppercase tracking-widest">
            NEXUS SENTIMENT ANALYSIS
          </h4>
        </div>
        <div className="text-[10px] font-mono text-slate-400">
          DATA_LOG: {product.reviews.length} NODES REVIEWED // SECURE_AUDIT
        </div>
      </div>

      {isAnalyzing && (
        <div className="h-48 flex flex-col items-center justify-center gap-3 text-xs text-slate-400 font-mono">
          <div className="w-8 h-8 rounded-full border-2 border-neon-purple border-t-transparent animate-spin"></div>
          <span>RUNNING SEMANTIC ANOMALY SANITIZERS...</span>
        </div>
      )}

      {!isAnalyzing && report && (
        <div className="space-y-4 font-mono text-xs">
          {/* Security Trust Index Gauge */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Authenticity Grade Block */}
            <div className="p-3.5 bg-slate-900/60 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">
                Authenticity Score
              </span>
              {report.fakeReviewPercentage > 20 ? (
                <div className="flex items-center gap-1.5 text-neon-pink text-sm font-bold">
                  <ShieldAlert className="w-4 h-4" />{" "}
                  {100 - report.fakeReviewPercentage}% SECURE
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-neon-green text-sm font-bold">
                  <ShieldCheck className="w-4.5 h-4.5" />{" "}
                  {100 - report.fakeReviewPercentage}% GENUINE
                </div>
              )}
              <span className="text-[9px] text-slate-400 mt-1">
                {report.fakeReviewPercentage}% suspect reviews flagged
              </span>
            </div>

            {/* Sentiment Breakdown Ratio bars */}
            <div className="p-3 col-span-2 bg-slate-900/60 rounded-xl border border-white/5">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest mb-2 block">
                Cerebral Satisfaction Ratio
              </span>

              <div className="space-y-1.5">
                {/* Positive bar */}
                <div>
                  <div className="flex justify-between text-[9px] font-mono text-slate-300 mb-0.5">
                    <span className="flex items-center gap-1">
                      <Smile className="w-3.5 h-3.5 text-neon-green" /> Positive
                      Resonance
                    </span>
                    <span className="font-bold text-neon-green">
                      {report.sentimentPercentage.positive}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-neon-green"
                      style={{
                        width: `${report.sentimentPercentage.positive}%`,
                      }}
                    ></div>
                  </div>
                </div>

                {/* Negative bar */}
                <div>
                  <div className="flex justify-between text-[9px] font-mono text-slate-300 mb-0.5">
                    <span className="flex items-center gap-1">
                      <Frown className="w-3.5 h-3.5 text-neon-pink" /> Negative
                      Resistance
                    </span>
                    <span className="font-bold text-neon-pink">
                      {report.sentimentPercentage.negative}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-neon-pink"
                      style={{
                        width: `${report.sentimentPercentage.negative}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Verdict Text */}
          <div className="p-3 bg-neon-purple/5 border border-neon-purple/35 rounded-xl text-[11px] text-purple-100 flex items-start gap-2.5">
            <ClipboardCheck className="w-4 h-4 text-neon-purple shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block uppercase tracking-widest text-[9px] text-neon-purple">
                Security Verification Verdict
              </span>
              {report.verdict}
            </div>
          </div>

          {/* Highlights Pros and Cons lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
            <div className="bg-neon-green/5 p-3 rounded-xl border border-neon-green/15">
              <span className="text-[9px] text-neon-green uppercase font-bold tracking-widest flex items-center gap-1.5 mb-2">
                <Smile className="w-3.5 h-3.5" /> Top Synaptic Pros
              </span>
              <ul className="space-y-1 text-[11px] text-slate-300 list-disc list-inside">
                {report.pros.map((pro, index) => (
                  <li key={index} className="leading-relaxed">
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-neon-pink/5 p-3 rounded-xl border border-neon-pink/15">
              <span className="text-[9px] text-neon-pink uppercase font-bold tracking-widest flex items-center gap-1.5 mb-2">
                <Frown className="w-3.5 h-3.5" /> Environmental Cons
              </span>
              <ul className="space-y-1 text-[11px] text-slate-300 list-disc list-inside">
                {report.cons.map((con, index) => (
                  <li key={index} className="leading-relaxed">
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
