import { Layout } from "@/components/Layout";
import { SpeakButton } from "@/components/SpeakButton";

const woundCards = [
  {
    title: "تنظيف الجرح",
    desc: "اغسل الجرح بماء نظيف وصابون خفيف، وما تستعملش الكحول مباشرة لأنه يضر الجلد.",
    icon: "💧",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
  },
  {
    title: "تغطية الجرح",
    desc: "استعمل شاش معقم، وغير الضمادة كل يوم أو ملي تتوسخ.",
    icon: "🩹",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
  {
    title: "مراقبة الجرح",
    desc: "إذا لاحظت انتفاخ، حرارة، أو ألم شديد، لازم تروح للطبيب بسرعة.",
    icon: "👁️",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
  },
  {
    title: "نصائح عامة",
    desc: "اغسل يديك مليح قبل ما تمس الجرح، وما تخليش الجرح مكشوف بزاف.",
    icon: "💡",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
  },
];

const warningText =
  "روح للطبيب إذا الجرح ما تبراش بعد أسبوعين، أو إذا ظهر احمرار أو انتفاخ، أو إذا خرج صديد، أو إذا أحسست بحرارة أو ألم شديد.";

export default function Plaies() {
  return (
    <Layout title="التعامل مع الجروح" backHref="/conseils">
      <div className="space-y-4">
        <div className="bg-card border border-card-border rounded-2xl p-5">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm text-foreground/90 leading-relaxed">
              مريض السكري لازم يعامل الجروح بعناية خاصة لأن ارتفاع السكر يبطئ من عملية الشفاء
              ويزيد خطر العدوى.
            </p>
            <SpeakButton text="مريض السكري لازم يعامل الجروح بعناية خاصة لأن ارتفاع السكر يبطئ من عملية الشفاء ويزيد خطر العدوى." />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {woundCards.map((card, i) => (
            <div
              key={i}
              data-testid={`wound-card-${i}`}
              className={`flex gap-4 p-4 rounded-2xl border ${card.bg} ${card.border}`}
            >
              <span className="text-2xl shrink-0">{card.icon}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className={`font-bold text-sm ${card.color}`}>{card.title}</h3>
                  <SpeakButton text={card.title + ". " + card.desc} />
                </div>
                <p className="text-sm text-foreground/85 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-base text-foreground">متى تروح للطبيب؟</h3>
            <SpeakButton text={warningText} />
          </div>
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
