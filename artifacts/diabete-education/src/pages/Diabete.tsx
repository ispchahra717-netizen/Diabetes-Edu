import { Layout } from "@/components/Layout";
import { InfoCardGroup } from "@/components/InfoCard";
import { SpeakButton } from "@/components/SpeakButton";

const definitionText =
  "السكري هو مرض مزمن وين السكر يبقى عالي في الدم على خاطر الجسم ما يقدرش يستعمل الأنسولين. الأنسولين يخدم كيما المفتاح لي يحل الكبدة ويخزن فيها السكر الزايد فالدم، وإذا ما يخدمش مليح السكر يبقى طالع.";

const typesText =
  "النوع الأول: يبان بكري، الجسم ما يفرزش أنسولين، لازم حقن أنسولين طول الحياة. النوع الثاني: يجي غالباً مع الكبر وزيادة الوزن، الجسم يفرز أنسولين بصح ما يخدمش مليح. سكري الحمل: يبان عند بعض النساء في الحمل ويختفي بعد الولادة.";
const symptomsText =
  "العطش بزاف. التبول بزاف. نقصان الوزن بلا سبب. تعب وإرهاق. تشوش في النظر. جروح ما تبرىش بسهولة.";
const complicationsText =
  "مشاكل في العينين حتى فقدان البصر. مشاكل في الكلاوي. مشاكل في القلب والشرايين. مشاكل في الأعصاب والقدمين.";
const preventionText =
  "نقصان الوزن إذا كان زائد. ممارسة الرياضة بانتظام. أكل صحي ومتوازن. مراقبة السكر في الدم بانتظام. متابعة الطبيب بانتظام.";

const cards = [
  {
    id: "types",
    icon: "🔍",
    label: "أنواع السكري",
    contentText: typesText,
    content: (
      <ul className="space-y-2">
        <li>النوع الأول: يبان بكري، الجسم ما يفرزش أنسولين، لازم حقن أنسولين طول الحياة.</li>
        <li>النوع الثاني: يجي غالباً مع الكبر وزيادة الوزن، الجسم يفرز أنسولين بصح ما يخدمش مليح.</li>
        <li>سكري الحمل: يبان عند بعض النساء في الحمل ويختفي بعد الولادة، بصح لازم متابعة باش ما يتأثرش الجنين.</li>
      </ul>
    ),
  },
  {
    id: "symptoms",
    icon: "⚠️",
    label: "الأعراض",
    contentText: symptomsText,
    content: (
      <ul className="space-y-2">
        <li>العطش بزاف.</li>
        <li>التبول بزاف.</li>
        <li>نقصان الوزن بلا سبب.</li>
        <li>تعب وإرهاق.</li>
        <li>تشوش في النظر.</li>
        <li>جروح ما تبرىش بسهولة.</li>
      </ul>
    ),
  },
  {
    id: "complications",
    icon: "🚨",
    label: "المضاعفات",
    contentText: complicationsText,
    content: (
      <ul className="space-y-2">
        <li>مشاكل في العينين (حتى فقدان البصر).</li>
        <li>مشاكل في الكلاوي.</li>
        <li>مشاكل في القلب والشرايين.</li>
        <li>مشاكل في الأعصاب والقدمين (قدم السكري).</li>
      </ul>
    ),
  },
  {
    id: "prevention",
    icon: "🛡️",
    label: "الوقاية",
    contentText: preventionText,
    content: (
      <ul className="space-y-2">
        <li>نقصان الوزن إذا كان زائد.</li>
        <li>ممارسة الرياضة بانتظام.</li>
        <li>أكل صحي ومتوازن (نقص السكر والدهون).</li>
        <li>مراقبة السكر في الدم بانتظام.</li>
        <li>متابعة الطبيب بانتظام.</li>
      </ul>
    ),
  },
];

export default function Diabete() {
  return (
    <Layout title="ماهو السكري" backHref="/">
      <div className="space-y-5">
        <div className="bg-card border border-card-border rounded-2xl p-5 text-sm leading-relaxed text-foreground/90">
          <div className="flex items-start justify-between gap-3">
            <p>{definitionText}</p>
            <SpeakButton text={definitionText} className="mt-0.5" />
          </div>
        </div>

        <InfoCardGroup cards={cards} />

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h3 className="font-bold text-base mb-4 text-primary">مخطط أنواع السكري</h3>
          <div className="text-sm space-y-3">
            <div className="flex flex-col gap-2">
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
      </div>
    </Layout>
  );
}
