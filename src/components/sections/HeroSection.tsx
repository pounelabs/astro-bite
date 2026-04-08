import EmailForm from "../EmailForm";
import StarDecoration from "../StarDecoration";

export default function HeroSection() {
  return (
    <section className="relative bg-primary overflow-hidden py-16 sm:py-24 lg:py-32">
      {/* Decorative stars */}
      <StarDecoration
        className="absolute top-12 left-[10%] text-ink animate-float hidden sm:block"
        size={20}
      />
      <StarDecoration
        className="absolute top-24 right-[15%] text-ink animate-float-delayed hidden sm:block"
        size={32}
      />
      <StarDecoration
        className="absolute bottom-16 left-[5%] text-ink animate-float"
        size={16}
      />
      <StarDecoration
        className="absolute top-[40%] right-[8%] text-tertiary animate-float-delayed hidden sm:block"
        size={24}
      />

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Text content */}
          <div className="relative z-10 animate-fade-in-up">
            <h1 className="font-heading font-bold text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.02em] text-ink mb-6">
              THE GALAXY&apos;S{" "}
              <span className="text-tertiary">TASTIEST</span> NEWS IN 5 MINS
            </h1>
            <p className="font-body text-base sm:text-xl text-ink/80 max-w-lg mb-8">
              Your daily digest of curated food trends, handpicked
              recipes, planet-tested reviews, and culinary fuel that powers the
              foodie in you.
            </p>
            <EmailForm
              buttonText="JOIN FOR FREE"
              className="max-w-md"
            />
            <p className="mt-4 font-body text-xs text-ink/50">
              Free forever. No spam. Unsubscribe anytime.
            </p>
          </div>

          {/* Right: Illustration area */}
          <div className="relative flex items-center justify-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96">
              {/* Burger illustration */}
              <div className="absolute inset-0 bg-surface-container-highest border-4 border-ink rounded-full flex items-center justify-center shadow-[6px_6px_0_0_#000]">
                <span className="text-7xl sm:text-8xl lg:text-9xl">🍔</span>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 bg-tertiary text-surface border-4 border-ink rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center shadow-[3px_3px_0_0_#000] font-heading font-bold text-[10px] sm:text-xs uppercase animate-float">
                NEW!
              </div>
              <div className="absolute -bottom-1 -left-4 sm:-bottom-2 sm:-left-6 bg-secondary text-surface border-4 border-ink rounded-md px-2 py-1 sm:px-3 sm:py-1.5 shadow-[3px_3px_0_0_#000] font-heading font-bold text-[10px] sm:text-xs uppercase rotate-[-6deg] animate-float-delayed">
                5 MIN READ
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
