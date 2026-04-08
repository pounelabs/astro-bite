import SpeechBubble from "../SpeechBubble";
import StarDecoration from "../StarDecoration";

export default function TestimonialSection() {
  return (
    <section className="bg-surface-container py-16 sm:py-24 relative overflow-hidden">
      <StarDecoration
        className="absolute top-16 left-[6%] text-primary"
        size={22}
      />
      <StarDecoration
        className="absolute bottom-8 right-[10%] text-tertiary"
        size={18}
      />

      <div className="max-w-3xl mx-auto px-4">
        <SpeechBubble className="mb-12">
          <p className="font-body text-lg sm:text-xl leading-relaxed text-ink mb-4">
            &ldquo;<strong>ASTRO-BITE</strong> is the only newsletter I open
            every single morning. It&apos;s the perfect blend of intergalactic
            chaos and culinary genius.{" "}
            <span className="text-tertiary font-semibold">
              My nebula souffl&eacute; has never been fluffier.
            </span>
            &rdquo;
          </p>
          <div className="flex items-center gap-3 mt-6">
            <div className="w-12 h-12 bg-primary border-4 border-ink rounded-full flex items-center justify-center text-xl">
              👩‍🍳
            </div>
            <div>
              <p className="font-heading font-bold text-sm uppercase">
                Chef Nova Starfield
              </p>
              <p className="font-body text-xs text-ink/60">
                Galactic Pastry Commander
              </p>
            </div>
          </div>
        </SpeechBubble>
      </div>
    </section>
  );
}
