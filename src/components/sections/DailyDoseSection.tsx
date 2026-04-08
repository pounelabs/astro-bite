import StarDecoration from "../StarDecoration";

const contentItems = [
  { emoji: "🌶️", text: "Spicy food trends from around the world" },
  { emoji: "👨‍🍳", text: "Chef-approved recipes you can actually make" },
  { emoji: "🍕", text: "Restaurant discoveries & hidden gems" },
  { emoji: "🔬", text: "Food science that'll blow your mind" },
];

export default function DailyDoseSection() {
  return (
    <section id="about" className="relative bg-primary py-16 sm:py-24 overflow-hidden">
      <StarDecoration
        className="absolute top-8 right-[12%] text-ink"
        size={28}
      />
      <StarDecoration
        className="absolute bottom-12 left-[8%] text-ink"
        size={18}
      />

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-[-0.02em] text-ink mb-8">
              YOUR DAILY DOSE OF{" "}
              <span className="text-tertiary">ASTRO-FLAVOR</span>
            </h2>
            <ul className="space-y-4">
              {contentItems.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">{item.emoji}</span>
                  <span className="font-body text-lg text-ink/80">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Newsletter preview mockup */}
          <div className="relative">
            <div className="bg-surface border-4 border-ink rounded-md p-6 shadow-[6px_6px_0_0_#000] rotate-[2deg]">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-tertiary border-2 border-ink" />
                <div className="w-3 h-3 rounded-full bg-primary border-2 border-ink" />
                <div className="w-3 h-3 rounded-full bg-secondary border-2 border-ink" />
              </div>
              <div className="bg-primary/30 border-2 border-ink/20 rounded p-4 mb-3">
                <p className="font-heading font-bold text-sm uppercase text-ink/60">
                  ASTRO-BITE DAILY
                </p>
              </div>
              <div className="space-y-3">
                <div className="h-3 bg-ink/10 rounded w-full" />
                <div className="h-3 bg-ink/10 rounded w-4/5" />
                <div className="h-3 bg-ink/10 rounded w-3/4" />
                <div className="h-8 bg-tertiary/20 border-2 border-ink/20 rounded mt-4 flex items-center justify-center">
                  <span className="font-heading text-xs font-bold text-ink/40 uppercase">
                    Featured Recipe
                  </span>
                </div>
                <div className="h-3 bg-ink/10 rounded w-full" />
                <div className="h-3 bg-ink/10 rounded w-2/3" />
              </div>
            </div>
            <div className="absolute -top-3 -left-3 bg-secondary text-surface border-4 border-ink rounded-md px-3 py-1.5 shadow-[3px_3px_0_0_#000] font-heading font-bold text-xs uppercase rotate-[-8deg]">
              DAILY DROP
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
