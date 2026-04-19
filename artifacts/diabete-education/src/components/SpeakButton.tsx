import { speakSentence } from "@/hooks/useSpeech";

interface SpeakButtonProps {
  text: string;
  lang?: string;
}

export function SpeakButton({ text, lang = "ar" }: SpeakButtonProps) {
  return (
    <button
      type="button"
      onClick={() => speakSentence(text, lang)}
      className="text-base leading-none hover:opacity-70 transition-opacity"
      title="استمع"
      aria-label="استمع"
    >
      🔊
    </button>
  );
}
