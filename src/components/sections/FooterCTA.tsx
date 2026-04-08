import EmailForm from "../EmailForm";
import StarDecoration from "../StarDecoration";

export default function FooterCTA() {
  return (
    <section
      id="subscribe"
      className="relative bg-ink text-surface py-16 sm:py-24 overflow-hidden"
    >
      <StarDecoration
        className="absolute top-8 left-[12%] text-primary"
        size={20}
      />
      <StarDecoration
        className="absolute top-16 right-[8%] text-tertiary"
        size={28}
      />
      <StarDecoration
        className="absolute bottom-12 left-[20%] text-secondary"
        size={16}
      />

      <div className="max-w-2xl mx-auto px-4 text-center">
        <h2 className="font-heading font-bold text-4xl sm:text-5xl leading-[0.95] tracking-[-0.02em] text-primary mb-4">
          SIGN UP FOR LIFT OFF
        </h2>
        <p className="font-body text-lg text-surface/70 mb-8">
          Join thousands of foodies getting the galaxy&apos;s best food content
          delivered daily. It&apos;s free, forever.
        </p>
        <EmailForm
          buttonText="LAUNCH ME 🚀"
          className="max-w-md mx-auto"
        />
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-4 mt-16 pt-8 border-t border-surface/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-heading font-bold text-lg text-primary">
            ASTRO-BITE
          </p>
          <p className="font-body text-sm text-surface/40">
            &copy; 2026 Astro-Bite. Made with cosmic love.
          </p>
        </div>
      </div>
    </section>
  );
}
