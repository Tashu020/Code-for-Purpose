export default function InsightCard({ answer, loading }: { answer: string; loading: boolean }) {
  return (
    <div className="bg-black border border-[#d0bcff]/20 p-4 font-mono relative min-h-[120px]">
      <div className="absolute top-2 right-3 text-[9px] text-[#d0bcff] opacity-30 tracking-widest">INTEL_OUTPUT</div>

      {loading ? (
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[#8b5cf6] text-sm">{">"}</span>
          <span className="text-[#cbc3d7] text-xs">Analyzing dataset<span className="blink">█</span></span>
        </div>
      ) : answer ? (
        <div className="mt-2">
          <pre className="text-[11px] text-[#cbc3d7] whitespace-pre-wrap leading-relaxed font-mono">{answer}</pre>
          <div className="mt-3 pt-2 border-t border-[#1b1b1b] text-[9px] text-[#494454] tracking-widest">
            ▮ SOURCE: loans.csv · risk_policy.txt · fca_consumer_duty.pdf
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[#8b5cf6] text-sm">{">"}</span>
          <span className="text-[#353535] text-xs">Awaiting query input<span className="blink">█</span></span>
        </div>
      )}
    </div>
  );
}