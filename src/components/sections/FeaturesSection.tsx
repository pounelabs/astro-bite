import Card from "../Card";

const features = [
  {
    icon: "🔭",
    title: "CURATED",
    description:
      "We scan the entire food galaxy so you don't have to. Only the tastiest stories make it to your inbox.",
  },
  {
    icon: "🧪",
    title: "FLAVOR-TESTED",
    description:
      "Every recipe, trend, and tip is taste-tested by our crew before it reaches you. No bland content allowed.",
  },
  {
    icon: "⚡",
    title: "BITESIZE",
    description:
      "Everything you need in 5 minutes or less. Perfect for your morning coffee or lunch break reading.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-surface-container py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid sm:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
