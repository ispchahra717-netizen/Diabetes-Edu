import { Layout } from "@/components/Layout";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contacts = [
  {
    icon: <Phone size={20} />,
    label: "الهاتف",
    value: "021 XX XX XX",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    icon: <Mail size={20} />,
    label: "البريد الإلكتروني",
    value: "contact@diabete-education.dz",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    icon: <MapPin size={20} />,
    label: "العنوان",
    value: "الجزائر العاصمة، الجزائر",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  {
    icon: <Clock size={20} />,
    label: "ساعات العمل",
    value: "من الأحد إلى الخميس، 8:00 - 17:00",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
  },
];

export default function Contact() {
  return (
    <Layout title="الاتصال" backHref="/">
      <div className="space-y-4">
        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h2 className="text-base font-bold mb-4 text-foreground">تواصل معنا</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            إذا عندك أي سؤال أو تريد معلومات إضافية حول السكري، تقدر تتواصل معنا عبر المعلومات التالية.
          </p>
        </div>

        <div className="space-y-3">
          {contacts.map((c, i) => (
            <div
              key={i}
              data-testid={`contact-item-${i}`}
              className="flex items-center gap-4 bg-card border border-card-border rounded-2xl p-4"
            >
              <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center shrink-0 ${c.color}`}>
                {c.icon}
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{c.label}</p>
                <p className="text-sm font-semibold text-foreground mt-0.5">{c.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h2 className="text-base font-bold mb-3 text-foreground">أرقام الطوارئ</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 rounded-xl bg-red-400/10 border border-red-400/20">
              <p className="text-2xl font-bold text-red-400">15</p>
              <p className="text-xs text-muted-foreground mt-1">سامور / إسعاف</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-cyan-400/10 border border-cyan-400/20">
              <p className="text-2xl font-bold text-cyan-400">1548</p>
              <p className="text-xs text-muted-foreground mt-1">الصحة العمومية</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
