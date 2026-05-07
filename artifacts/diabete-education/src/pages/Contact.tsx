import { Layout } from "@/components/Layout";

const contactButtons = [
  {
    icon: "📞",
    label: "اتصال هاتفي",
    href: "tel:+213600000000",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/30",
  },
  {
    icon: "✉️",
    label: "رسالة نصية",
    href: "sms:+213600000000?body=أحتاج مساعدة بخصوص السكري",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/30",
  },
  {
    icon: "💬",
    label: "واتساب",
    href: "https://wa.me/213600000000",
    color: "text-green-400",
    bg: "bg-green-400/10",
    border: "border-green-400/30",
  },
  {
    icon: "📧",
    label: "بريد إلكتروني",
    href: "mailto:doctor@example.com?subject=استشارة حول السكري",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
  },
  {
    icon: "📍",
    label: "موقع العيادة",
    href: "https://maps.google.com/?q=عيادة+السكري+وهران",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/30",
  },
];

const emergencyNumbers = [
  {
    icon: "🚔",
    label: "الشرطة",
    number: "1548",
    href: "tel:1548",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/30",
  },
  {
    icon: "🚑",
    label: "الحماية المدنية",
    number: "14",
    href: "tel:14",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/30",
  },
  {
    icon: "🛡️",
    label: "الدرك الوطني",
    number: "1055",
    href: "tel:1055",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/30",
  },
];

export default function Contact() {
  return (
    <Layout title="الاتصال" backHref="/">
      <div className="space-y-5">
        <div className="space-y-3">
          <h2 className="text-base font-bold text-foreground px-1">👩‍⚕️ الاتصال بالطبيب</h2>
          {contactButtons.map((btn) => (
            <a
              key={btn.label}
              href={btn.href}
              target={btn.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className={`flex items-center gap-4 p-4 rounded-2xl border ${btn.bg} ${btn.border} transition-all hover:brightness-110 active:scale-[0.98]`}
            >
              <span className="text-2xl shrink-0">{btn.icon}</span>
              <span className={`font-bold text-sm ${btn.color}`}>{btn.label}</span>
            </a>
          ))}
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-bold text-foreground px-1">🚨 أرقام الطوارئ في الجزائر</h2>
          {emergencyNumbers.map((e) => (
            <a
              key={e.label}
              href={e.href}
              className={`flex items-center justify-between gap-4 p-4 rounded-2xl border ${e.bg} ${e.border} transition-all hover:brightness-110 active:scale-[0.98]`}
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl shrink-0">{e.icon}</span>
                <span className={`font-bold text-sm ${e.color}`}>{e.label}</span>
              </div>
              <span className={`text-2xl font-bold ${e.color}`}>{e.number}</span>
            </a>
          ))}
        </div>
      </div>
    </Layout>
  );
}
