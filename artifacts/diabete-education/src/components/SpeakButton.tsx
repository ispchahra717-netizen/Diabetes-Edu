import { useState } from "react";
import { Volume2 } from "lucide-react";
import { speakSentence } from "@/hooks/useSpeech";

interface SpeakButtonProps {
  text: string;
  lang?: string;
  className?: string;
}

export function SpeakButton({ text, lang = "ar", className = "" }: SpeakButtonProps) {
  const [active, setActive] = useState(false);

  const handleClick = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    setActive(true);
    speakSentence(text, lang);
    setTimeout(() => setActive(false), 2000);
  };

  return (
    <span
      role="button"
      tabIndex={0}
      aria-label="استمع"
      title="استمع"
      onClick={handleClick as React.MouseEventHandler}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleClick(e);
      }}
      style={{ position: "relative", zIndex: 10 }}
      className={`inline-flex items-center justify-center w-7 h-7 rounded-full cursor-pointer transition-all shrink-0
        ${active
          ? "text-primary bg-primary/20 scale-110"
          : "text-muted-foreground hover:text-primary hover:bg-primary/10"
        } ${className}`}
    >
      <Volume2 size={14} className={active ? "animate-pulse" : ""} />
    </span>
  );
}
