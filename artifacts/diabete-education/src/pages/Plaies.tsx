import { Layout } from "@/components/Layout";
import { speakSentence } from "@/hooks/useSpeech";

const definitionText =
  "مريض السكري لازم يعامل الجروح بعناية خاصة لأن ارتفاع السكر يبطئ من عملية الشفاء ويزيد خطر العدوى.";

const woundCards = [
  {
    title: "تنظيف الجرح 🔊",
    spokenText: "تنظيف الجرح: اغسل الجرح بماء نظيف وصابون خفيف. لا تستخدم الكحول مباشرة على الجرح لأنه يضر الجلد ويبطئ الشفاء.",
    desc: "اغسل الجرح بماء نظيف وصابون خفيف، وما تستعملش الكحول مباشرة لأنه يضر الجلد.",
    icon: "💧",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
  },
  {
    title: "تغطية الجرح 🔊",
    spokenText: "تغطية الجرح: استخدم شاشاً معقماً لتغطية الجرح وغير الضمادة كل يوم أو عند الاتساخ للوقاية من العدوى.",
    desc: "استعمل شاش معقم، وغير الضمادة كل يوم أو ملي تتوسخ.",
    icon: "🩹",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
  {
    title: "مراقبة الجرح 🔊",
    spokenText: "مراقبة الجرح: إذا لاحظت انتفاخاً، احمراراً، حرارة، أو ألماً شديداً حول الجرح، توجه إلى الطبيب فوراً.",
    desc: "إذا لاحظت انتفاخ، حرارة، أو ألم شديد، لازم تروح للطبيب بسرعة.",
    icon: "👁️",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
  },
  {
    title: "نصائح عامة 🔊",
    spokenText: "نصائح عامة للجروح: اغسل يديك جيداً قبل لمس الجرح، ولا تترك الجرح مكشوفاً لفترة طويلة لتجنب التلوث.",
    desc: "اغسل يديك مليح قبل ما تمس الجرح، وما تخليش الجرح مكشوف بزاف.",
    icon: "💡",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
  },
];

export default function Plaies() {
  return (
    <Layout title="التعامل مع الجروح" backHref="/conseils">
      <div className="space-y-4">
        <div className="bg-card border border-card-border rounded-2xl p-5">
          <p className="text-sm text-foreground/90 leading-relaxed">
            {definitionText}{" "}
            <button
              type="button"
              onClick={() => speakSentence(definitionText, "ar")}
              className="inline text-base hover:opacity-70 transition-opacity"
              title="استمع"
            >
              🔊
            </button>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {woundCards.map((card, i) => (
            <button
              key={i}
              type="button"
              data-testid={`wound-card-${i}`}
              onClick={() => speakSentence(card.spokenText, "ar")}
              className={`flex gap-4 p-4 rounded-2xl border ${card.bg} ${card.border} w-full text-right transition-all hover:brightness-110`}
            >
              <span className="text-2xl shrink-0">{card.icon}</span>
              <div className="flex-1">
                <h3 className={`font-bold text-sm mb-1.5 ${card.color}`}>{card.title}</h3>
                <p className="text-sm text-foreground/85 leading-relaxed">{card.desc}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h3 className="font-bold text-base mb-3 text-foreground">متى تروح للطبيب؟</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2 text-red-400">
              <span className="mt-0.5">⚠</span>
              <span>إذا الجرح ما تبراش بعد أسبوعين</span>
            </li>
            <li className="flex items-start gap-2 text-red-400">
              <span className="mt-0.5">⚠</span>
              <span>إذا ظهر احمرار أو انتفاخ حول الجرح</span>
            </li>
            <li className="flex items-start gap-2 text-red-400">
              <span className="mt-0.5">⚠</span>
              <span>إذا خرج صديد من الجرح</span>
            </li>
            <li className="flex items-start gap-2 text-red-400">
              <span className="mt-0.5">⚠</span>
              <span>إذا أحسست بحرارة أو ألم شديد</span>
            </li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
