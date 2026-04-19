import { Layout } from "@/components/Layout";
import { InfoCardGroup } from "@/components/InfoCard";
import { SpeakButton } from "@/components/SpeakButton";

const definitionText =
  "قدم السكري هي مضاعفة خطيرة وين الجروح الصغيرة تولي كبيرة وما تبرىش بسهولة بسبب ارتفاع السكر في الدم.";

const causesText =
  "ضعف الدورة الدموية في الرجلين. نقص الإحساس في الرجلين. الجروح الصغيرة اللي ما تتعالجش مليح وتولي كبيرة. ارتفاع السكر في الدم اللي يخلي الجروح ما تبرىش.";
const symptomsText =
  "جروح ما تبرىش، انتفاخ، احمرار، أو حتى تقرحات في الرجل.";
const preventionText =
  "لازم تغسل رجليك كل يوم، تفحصهم مليح، تلبس صباط مريح، وما تمشيش حافي.";

const cards = [
  {
    id: "causes",
    icon: "🔍",
    label: "الأسباب",
    contentText: causesText,
    content: (
      <ul className="space-y-2">
        <li>ضعف الدورة الدموية في الرجلين.</li>
        <li>نقص الإحساس في الرجلين (ما تحسش بالجروح الصغيرة).</li>
        <li>الجروح الصغيرة اللي ما تتعالجش مليح وتولي كبيرة.</li>
        <li>ارتفاع السكر في الدم اللي يخلي الجروح ما تبرىش.</li>
      </ul>
    ),
  },
  {
    id: "symptoms",
    icon: "⚠️",
    label: "الأعراض",
    contentText: symptomsText,
    content: (
      <p>الأعراض: جروح ما تبرىش، انتفاخ، احمرار، أو حتى تقرحات في الرجل.</p>
    ),
  },
  {
    id: "prevention",
    icon: "🛡️",
    label: "الوقاية",
    contentText: preventionText,
    content: (
      <p>الوقاية: لازم تغسل رجليك كل يوم، تفحصهم مليح، تلبس صباط مريح، وما تمشيش حافي.</p>
    ),
  },
];

export default function Pied() {
  return (
    <Layout title="قدم السكري" backHref="/conseils">
      <div className="space-y-5">
        <div className="bg-card border border-card-border rounded-2xl p-5 text-sm leading-relaxed text-foreground/90">
          <div className="flex items-start justify-between gap-3">
            <p>{definitionText}</p>
            <SpeakButton text={definitionText} className="mt-0.5" />
          </div>
        </div>

        <InfoCardGroup cards={cards} />

        <div className="bg-card border border-card-border rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="font-bold text-base text-foreground">فيديو توضيحي</h3>
          </div>
          <div className="p-5">
            <div className="bg-secondary/50 rounded-xl flex items-center justify-center h-40 text-muted-foreground text-sm">
              <p>الفيديو غير متاح حالياً</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h3 className="font-bold text-base mb-3 text-foreground">نصائح للعناية بالقدمين</h3>
          <ul className="space-y-2 text-sm text-foreground/90">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">✓</span>
              <span>اغسل رجليك كل يوم بالماء الدافئ والصابون</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">✓</span>
              <span>جفف رجليك مليح خاصة بين الأصابع</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">✓</span>
              <span>فحص رجليك كل يوم على أي جروح أو تغيرات</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">✓</span>
              <span>لبس صباط مريح ومريح على القدم</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-0.5">✗</span>
              <span>ما تمشيش حافي حتى في الدار</span>
            </li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
