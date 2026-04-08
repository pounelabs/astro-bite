import { ReactNode } from "react";

type CardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
};

export default function Card({
  icon,
  title,
  description,
  className = "",
}: CardProps) {
  return (
    <div
      className={`bg-surface-container-lowest border-4 border-ink rounded-md p-6 shadow-[4px_4px_0_0_#000] ${className}`}
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-heading font-bold text-xl uppercase mb-2">
        {title}
      </h3>
      <p className="font-body text-sm leading-relaxed">{description}</p>
    </div>
  );
}
