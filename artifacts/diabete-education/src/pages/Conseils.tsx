import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Footprints, Salad, Syringe, Bandage } from "lucide-react";

const SUB_CARDS = [
  {
    href: "/pied",
    icon: <Footprints size={32} />,
    label: "القدم السكري",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/20",
    hoverBorder: "hover:border-red-400/50",
  },
  {
    href: "/regime",
    icon: <Salad size={32} />,
    label: "ريجيم",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
    hoverBorder: "hover:border-emerald-400/50",
  },
  {
    href: "/insuline",
    icon: <Syringe size={32} />,
    label: "الانسولين",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
    hoverBorder: "hover:border-cyan-400/50",
  },
  {
    href: "/plaies",
    icon: <Bandage size={32} />,
    label: "التعامل مع الجروح",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
    hoverBorder: "hover:border-amber-400/50",
  },
];

export default function Conseils() {
  return (
    <Layout title="التوجيهات والنصائح" backHref="/">
      <div className="grid grid-cols-2 gap-4">
        {SUB_CARDS.map((card) => (
          <Link key={card.href} href={card.href}>
            <div
              data-testid={`card-conseil-${card.href.replace("/", "")}`}
              className={`flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border cursor-pointer transition-all duration-200
                ${card.bg} ${card.border} ${card.hoverBorder}
                hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]`}
            >
              <span className={card.color}>{card.icon}</span>
              <h3 className={`text-sm font-bold text-center ${card.color}`}>{card.label}</h3>
            </div>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
