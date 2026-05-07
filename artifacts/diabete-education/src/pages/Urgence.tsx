import { Layout } from "@/components/Layout";
import { speakSentence } from "@/hooks/useSpeech";

const urgences = [
  {
    id: "hypo",
    icon: "🍬",
    title: "نقص السكر (Hypoglycémie)",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
    steps: [
      "تناول قطعة سكر أو كوب عصير",
      "انتظر 15 دقيقة",
      "أعد قياس السكر",
      "إذا ما تحسنتش، كرر الخطوة الأولى",
      "اتصل بالطبيب إذا بقي السكر منخفض",
    ],
    spokenText: "عند نقص السكر: تناول قطعة سكر أو كوب عصير، انتظر خمسة عشر دقيقة، ثم أعد قياس السكر. إذا ما تحسنتش، كرر الخطوة. اتصل بالطبيب إذا بقي السكر منخفض.",
    symptoms: ["تعرق", "رجفة", "جوع شديد", "دوخة", "قلق"],
  },
  {
    id: "hyper",
    icon: "💧",
    title: "ارتفاع السكر (Hyperglycémie)",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/30",
    steps: [
      "اشرب ماء كثير",
      "خذ دوائك المعتاد",
      "قس السكر كل ساعتين",
      "إذا تجاوز 2.5 g/L، اتصل بالطبيب",
      "تجنب السكريات والكربوهيدرات",
    ],
    spokenText: "عند ارتفاع السكر: اشرب ماء كثير، خذ دوائك المعتاد، وقس السكر كل ساعتين. إذا تجاوز 2.5 غرام لكل لتر، اتصل بالطبيب فوراً.",
    symptoms: ["عطش شديد", "كثرة التبول", "تعب", "تشوش النظر"],
  },
];

export default function Urgence() {
  return (
    <Layout title="الطوارئ" backHref="/">
      <div className="space-y-5">
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 text-sm text-red-300">
          ⚠️ في حالة خطر شديد، اتصل بالإسعاف على الرقم <strong>14</strong> أو <strong>1021</strong>
        </div>

        {urgences.map((u) => (
          <div key={u.id} className={`bg-card border ${u.border} rounded-2xl overflow-hidden`}>
            <button
              type="button"
              onClick={() => speakSentence(u.spokenText, "ar")}
              className={`w-full flex items-center gap-3 p-4 ${u.bg} text-right`}
            >
              <span className="text-3xl">{u.icon}</span>
              <div className="flex-1">
                <h2 className={`font-bold text-base ${u.color}`}>{u.title} 🔊</h2>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {u.symptoms.map((s) => (
                    <span key={s} className={`text-xs px-2 py-0.5 rounded-full border ${u.border} ${u.color}`}>{s}</span>
                  ))}
                </div>
              </div>
            </button>
            <div className="p-4">
              <p className={`text-xs font-bold mb-3 ${u.color}`}>ماذا تفعل؟</p>
              <ol className="space-y-2">
                {u.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/90">
                    <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${u.bg} ${u.color} border ${u.border}`}>
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}

        <div className="bg-card border border-card-border rounded-2xl p-4 text-sm text-foreground/90 space-y-2">
          <h3 className="font-bold text-foreground">📞 أرقام الطوارئ</h3>
          <p>🚑 الإسعاف: <strong className="text-primary">14</strong></p>
          <p>🏥 الحماية المدنية: <strong className="text-primary">1021</strong></p>
          <p>👩‍⚕️ طبيبك المعالج: في دفتر المتابعة</p>
        </div>
      </div>
    </Layout>
  );
}
