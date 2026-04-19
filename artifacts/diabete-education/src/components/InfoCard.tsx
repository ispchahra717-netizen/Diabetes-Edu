import { ReactNode, useState } from "react";
import { speakSentence } from "@/hooks/useSpeech";

interface InfoCardProps {
  id: string;
  icon: ReactNode;
  label: string;
  content: ReactNode;
  contentText?: string;
}

interface InfoCardGroupProps {
  cards: InfoCardProps[];
}

export function InfoCardGroup({ cards }: InfoCardGroupProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeCard = cards.find((c) => c.id === activeId);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {cards.map((card) => {
          const isActive = activeId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              data-testid={`card-info-${card.id}`}
              onClick={() => {
                setActiveId(isActive ? null : card.id);
                speakSentence(card.label, "ar");
              }}
              className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all text-center cursor-pointer w-full
                ${isActive
                  ? "bg-primary/10 border-primary/40 text-primary"
                  : "bg-card border-card-border text-foreground hover:bg-secondary hover:border-border"
                }`}
            >
              <span className="text-2xl">{card.icon}</span>
              <span className="text-sm font-semibold">{card.label}</span>
            </button>
          );
        })}
      </div>

      {activeCard && (
        <div className="bg-card border border-card-border rounded-xl p-4 text-sm text-foreground leading-relaxed animate-in fade-in duration-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-base text-primary">{activeCard.label}</h3>
            {activeCard.contentText && (
              <button
                type="button"
                onClick={() => speakSentence(activeCard.contentText!, "ar")}
                className="text-xs text-muted-foreground hover:text-primary transition-colors px-2 py-1 rounded-md hover:bg-primary/10"
              >
                🔊
              </button>
            )}
          </div>
          {activeCard.content}
        </div>
      )}

      {!activeCard && (
        <div className="bg-card border border-card-border rounded-xl p-4 text-center text-muted-foreground text-sm">
          اضغط على بطاقة باش تشوف التفاصيل هنا
        </div>
      )}
    </div>
  );
}
