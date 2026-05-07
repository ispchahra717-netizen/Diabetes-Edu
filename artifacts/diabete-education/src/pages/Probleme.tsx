import { Layout } from "@/components/Layout";
import { speakSentence } from "@/hooks/useSpeech";

const problems = [
  {
    icon: "💊",
    label: "نسيت الدواء",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
    advice: [
      "إذا تذكرت قريب من وقت الجرعة: خذها فوراً.",
      "إذا قرب وقت الجرعة الجاية: تجاوز اللي نسيتها.",
      "ما تاخذش جرعتين مع بعض.",
      "سجل في دفتر المتابعة.",
      "اتصل بالطبيب إذا ما عرفتش واش تدير.",
    ],
    spokenText: "إذا نسيت الدواء: خذه فوراً إذا تذكرت في الوقت. إذا قرب وقت الجرعة الجاية، تجاوز اللي نسيتها ولا تاخذش جرعتين مع بعض.",
  },
  {
    icon: "🤒",
    label: "أشعر بمَرض",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/30",
    advice: [
      "اشرب ماء كثير وابقَ في الراحة.",
      "قس السكر بصفة متكررة.",
      "لا توقف الدواء حتى وإن ما أكلتش.",
      "إذا كان السكر عالي جداً، اتصل بالطبيب.",
      "لا تأخذ دواء للزكام بدون استشارة الطبيب.",
    ],
    spokenText: "إذا أحسست بمرض: اشرب ماء كثير، قس السكر بصفة متكررة، ولا توقف الدواء. اتصل بالطبيب إذا كان السكر عالي جداً.",
  },
  {
    icon: "🍕",
    label: "أكلت حلويات بزاف",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/30",
    advice: [
      "قس السكر بعد ساعة ونصف.",
      "اشرب ماء كثير.",
      "امشي أو اعمل نشاط بدني خفيف.",
      "في المرة الجاية، نقص الكميات.",
      "سجل الحادثة في دفتر المتابعة.",
    ],
    spokenText: "إذا أكلت حلويات كثيرة: قس السكر بعد ساعة ونصف، اشرب ماء كثير، وامشي قليلاً لتحريك الجسم.",
  },
  {
    icon: "😵",
    label: "أحس بدوخة",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/30",
    advice: [
      "اجلس أو اتكأ فوراً.",
      "قس السكر إذا عندك جهاز.",
      "إذا السكر منخفض: تناول سكر أو عصير.",
      "إذا السكر طبيعي: استرح وشرب ماء.",
      "إذا الدوخة ما راحتش، اتصل بالطبيب.",
    ],
    spokenText: "عند الدوخة: اجلس فوراً وقس السكر. إذا منخفض، تناول سكر أو عصير. إذا ما تحسنتش، اتصل بالطبيب.",
  },
  {
    icon: "😴",
    label: "ما قستش السكر اليوم",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/30",
    advice: [
      "قسه الآن بأسرع وقت.",
      "سجل القياس مع ذكر التوقيت.",
      "حاول دير تذكير يومي على هاتفك.",
      "القياس المنتظم ضروري لمتابعة الحالة.",
    ],
    spokenText: "إذا ما قست السكر اليوم: قسه الآن بأسرع وقت وسجل النتيجة. ضع تذكيراً يومياً على هاتفك لتجنب النسيان.",
  },
];

export default function Probleme() {
  return (
    <Layout title="مشكلة حقيقية" backHref="/">
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground text-center pb-1">اضغط على مشكلتك باش تسمع النصيحة</p>

        {problems.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => speakSentence(p.spokenText, "ar")}
            className={`w-full text-right flex gap-4 p-4 rounded-2xl border ${p.bg} ${p.border} transition-all hover:brightness-110`}
          >
            <span className="text-3xl shrink-0">{p.icon}</span>
            <div className="flex-1">
              <h3 className={`font-bold text-sm mb-2 ${p.color}`}>{p.label} 🔊</h3>
              <ul className="space-y-1">
                {p.advice.map((a, j) => (
                  <li key={j} className="text-xs text-foreground/80 flex items-start gap-1.5">
                    <span className={`${p.color} shrink-0 mt-0.5`}>•</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </button>
        ))}
      </div>
    </Layout>
  );
}
