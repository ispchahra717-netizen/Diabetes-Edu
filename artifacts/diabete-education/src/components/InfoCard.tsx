import { ReactNode, useState } from "react";
import { SpeakButton } from "@/components/SpeakButton";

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
            <div
              key={card.id}
              data-testid={`card-info-${card.id}`}
              className={`relative flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all text-center
                ${isActive
                  ? "bg-primary/10 border-primary/40 text-primary"
                  : "bg-card border-card-border text-foreground hover:bg-secondary hover:border-border"
                }`}
            >
              <div
                className="absolute inset-0 cursor-pointer rounded-xl"
                onClick={() => setActiveId(isActive ? null : card.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setActiveId(isActive ? null : card.id)}
                aria-label={card.label}
              />
              <div className="relative z-10 flex items-center justify-between w-full px-1">
                <SpeakButton text={card.label} />
                <span className="text-2xl mx-auto">{card.icon}</span>
                <div className="w-7" />
              </div>
              <span className="relative z-10 text-sm font-semibold">{card.label}</span>
            </div>
          );
        })}
      </div>

      {activeCard && (
        <div className="bg-card border border-card-border rounded-xl p-4 text-sm text-foreground leading-relaxed animate-in fade-in duration-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-base text-primary">{activeCard.label}</h3>
            {activeCard.contentText && (
              <SpeakButton text={activeCard.contentText} />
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
