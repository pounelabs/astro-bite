import { ReactNode } from "react";

type SpeechBubbleProps = {
  children: ReactNode;
  className?: string;
};

export default function SpeechBubble({
  children,
  className = "",
}: SpeechBubbleProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="bg-surface border-4 border-ink rounded-md p-6 relative">
        {children}
      </div>
      {/* Speech bubble tail */}
      <div className="absolute -bottom-4 left-8">
        <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[16px] border-t-ink" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[12px] border-t-surface" />
      </div>
    </div>
  );
}
