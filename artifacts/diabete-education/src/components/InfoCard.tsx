import { ReactNode, useState } from "react";

interface InfoCardProps {
  id: string;
  icon: ReactNode;
  label: string;
  content: ReactNode;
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
        {cards.map((card) => (
          <button
            key={card.id}
            data-testid={`card-info-${card.id}`}
            onClick={() => setActiveId(activeId === card.id ? null : card.id)}
            className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all text-center cursor-pointer
              ${activeId === card.id
                ? "bg-primary/10 border-primary/40 text-primary"
                : "bg-card border-card-border text-foreground hover:bg-secondary hover:border-border"
              }`}
          >
            <span className="text-2xl">{card.icon}</span>
            <span className="text-sm font-semibold">{card.label}</span>
          </button>
        ))}
      </div>

      {activeCard && (
        <div className="bg-card border border-card-border rounded-xl p-4 text-sm text-foreground leading-relaxed animate-in fade-in duration-200">
          <h3 className="font-bold text-base mb-3 text-primary">{activeCard.label}</h3>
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
