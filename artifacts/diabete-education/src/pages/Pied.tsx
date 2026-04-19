import { Layout } from "@/components/Layout";
import { InfoCardGroup } from "@/components/InfoCard";
import { speakSentence } from "@/hooks/useSpeech";

const definitionText =
  "قدم السكري هي مضاعفة خطيرة. الجروح الصغيرة تولي كبيرة وما تبرىش بسهولة بسبب ارتفاع السكر في الدم.";

const cards = [
  {
    id: "causes",
    icon: "🔍",
    label: "الأسباب",
    contentText:
      "أسباب قدم السكري: ضعف الدورة الدموية في الرجلين، نقص الإحساس بسبب تلف الأعصاب، والجروح الصغيرة التي لا تلتئم بسبب ارتفاع السكر في الدم.",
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
    contentText:
      "أعراض قدم السكري: جروح لا تلتئم، انتفاخ، احمرار، أو تقرحات في القدم، مع فقدان الإحساس أو الشعور بوخز.",
    content: (
      <ul className="space-y-2">
        <li>جروح ما تبرىش.</li>
        <li>انتفاخ واحمرار حول الجرح.</li>
        <li>تقرحات في الرجل.</li>
        <li>فقدان الإحساس أو وخز في القدمين.</li>
      </ul>
    ),
  },
  {
    id: "prevention",
    icon: "🛡️",
    label: "الوقاية",
    contentText:
      "الوقاية من قدم السكري: اغسل رجليك كل يوم وافحصهم بعناية، لبس صباط مريح، ولا تمشي حافي حتى داخل البيت.",
    content: (
      <ul className="space-y-2">
        <li>اغسل رجليك كل يوم بالماء الدافئ.</li>
        <li>فحص رجليك كل يوم على أي جروح أو تغيرات.</li>
        <li>لبس صباط مريح ومريح على القدم.</li>
        <li className="text-red-400">ما تمشيش حافي حتى في الدار.</li>
      </ul>
    ),
  },
];

export default function Pied() {
  return (
    <Layout title="قدم السكري" backHref="/conseils">
      <div className="space-y-5">
        <div className="bg-card border border-card-border rounded-2xl p-5 text-sm leading-relaxed text-foreground/90">
          <p>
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

        <InfoCardGroup cards={cards} />

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h3 className="font-bold text-base mb-3 text-foreground">نصائح يومية للعناية بالقدمين</h3>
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
              <span>لبس صباط مريح ومناسب للقدم</span>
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
