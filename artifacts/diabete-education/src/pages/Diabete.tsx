import { Layout } from "@/components/Layout";
import { InfoCardGroup } from "@/components/InfoCard";
import { speakSentence } from "@/hooks/useSpeech";

const definitionText =
  "السكري هو مرض مزمن وبين السكر يبقى عالي في الدم على خاطر الجسم ما يفرزش يستعمل الأنسولين.";

const cards = [
  {
    id: "types",
    icon: "🔍",
    label: "أنواع السكري",
    contentText:
      "أنواع السكري: هناك النوع الأول الذي يظهر عادة في سن مبكرة ويحتاج إلى حقن الأنسولين، والنوع الثاني الذي يظهر غالبا عند الكبار ويرتبط بالسمنة ونمط الحياة.",
    content: (
      <ul className="space-y-2">
        <li>النوع الأول: يبان بكري، الجسم ما يفرزش أنسولين، لازم حقن أنسولين طول الحياة.</li>
        <li>النوع الثاني: يجي غالباً مع الكبر وزيادة الوزن، الجسم يفرز أنسولين بصح ما يخدمش مليح.</li>
        <li>سكري الحمل: يبان عند بعض النساء في الحمل ويختفي بعد الولادة.</li>
      </ul>
    ),
  },
  {
    id: "symptoms",
    icon: "⚠️",
    label: "الأعراض",
    contentText:
      "الأعراض: من أهم علامات السكري العطش الشديد، كثرة التبول، التعب المستمر، ونقص الوزن غير المبرر.",
    content: (
      <ul className="space-y-2">
        <li>العطش الشديد.</li>
        <li>كثرة التبول.</li>
        <li>التعب المستمر.</li>
        <li>نقص الوزن غير المبرر.</li>
        <li>تشوش في النظر.</li>
        <li>جروح ما تبرىش بسهولة.</li>
      </ul>
    ),
  },
  {
    id: "prevention",
    icon: "🛡️",
    label: "الوقاية",
    contentText:
      "الوقاية: يمكن تقليل خطر الإصابة بالسكري من النوع الثاني عبر ممارسة الرياضة بانتظام، اتباع نظام غذائي صحي، وتجنب السمنة.",
    content: (
      <ul className="space-y-2">
        <li>ممارسة الرياضة بانتظام.</li>
        <li>اتباع نظام غذائي صحي ومتوازن.</li>
        <li>تجنب السمنة وزيادة الوزن.</li>
        <li>مراقبة السكر في الدم بانتظام.</li>
        <li>متابعة الطبيب بانتظام.</li>
      </ul>
    ),
  },
  {
    id: "complications",
    icon: "👑",
    label: "المضاعفات",
    contentText:
      "المضاعفات: إذا لم يتم التحكم في السكري يمكن أن يؤدي إلى مشاكل في القلب، الكلى، العيون، والأعصاب.",
    content: (
      <ul className="space-y-2">
        <li>مشاكل في القلب والشرايين.</li>
        <li>مشاكل في الكلاوي.</li>
        <li>مشاكل في العيون (حتى فقدان البصر).</li>
        <li>مشاكل في الأعصاب والقدمين.</li>
      </ul>
    ),
  },
];

export default function Diabete() {
  return (
    <Layout title="ماهو السكري" backHref="/">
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
          <h3 className="font-bold text-base mb-4 text-primary">مخطط أنواع السكري</h3>
          <div className="text-sm space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
              <div>
                <p className="font-bold text-foreground">السكري</p>
                <div className="mt-2 pr-3 border-r-2 border-primary/30 space-y-3">
                  <div>
                    <p className="font-semibold text-cyan-400">النوع الأول</p>
                    <ul className="mt-1 text-muted-foreground space-y-0.5 pr-3 border-r border-cyan-400/30">
                      <li>يبان بكري (في الطفولة والشباب)</li>
                      <li>الجسم ما يفرزش أنسولين</li>
                      <li>لازم حقن أنسولين طول الحياة</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-emerald-400">النوع الثاني</p>
                    <ul className="mt-1 text-muted-foreground space-y-0.5 pr-3 border-r border-emerald-400/30">
                      <li>يجي غالباً مع الكبر وزيادة الوزن</li>
                      <li>الجسم يفرز أنسولين بصح ما يخدمش مليح</li>
                      <li>يتعالج بالحمية، الرياضة، والأدوية</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-amber-400">سكري الحمل</p>
                    <ul className="mt-1 text-muted-foreground space-y-0.5 pr-3 border-r border-amber-400/30">
                      <li>يبان عند بعض النساء أثناء الحمل</li>
                      <li>يختفي غالباً بعد الولادة</li>
                      <li>لازم متابعة باش ما يتأثرش الجنين</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
