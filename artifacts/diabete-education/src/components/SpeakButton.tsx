import { Volume2 } from "lucide-react";
import { speakSentence } from "@/hooks/useSpeech";

interface SpeakButtonProps {
  text: string;
  lang?: string;
  className?: string;
}

export function SpeakButton({ text, lang = "ar", className = "" }: SpeakButtonProps) {
  return (
    <button
      type="button"
      data-testid="btn-speak"
      onClick={(e) => {
        e.stopPropagation();
        speakSentence(text, lang);
      }}
      className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors shrink-0 ${className}`}
      title="استمع"
      aria-label="استمع"
    >
      <Volume2 size={14} />
    </button>
  );
}
