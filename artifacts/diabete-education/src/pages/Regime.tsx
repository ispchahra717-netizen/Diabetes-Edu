import { Layout } from "@/components/Layout";
import { SpeakButton } from "@/components/SpeakButton";

const generalTipsText =
  "حاول تاكل وجبات صغيرة ومقسمة طول النهار. نقص السكر والحلويات. زيد في الخضرة والفواكه. شرب الماء بزاف. تجنب الأكل المقلي والدهون المشبعة. اختار الحبوب الكاملة بدل المكررة.";

const recipes = [
  {
    name: "بغرير للسكري",
    desc: "تقدر تدير بغرير بلا سكر: استعمل دقيق كامل، خميرة، شوية ملح، والماء. ملي يطيب، بدل العسل بمربى طبيعي بلا سكر أو قطر ستيفيا.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
  },
  {
    name: "مقروط صحي",
    desc: "المقروط تقدر تديرو بالسميد الكامل، زيت الزيتون بدل السمن، وحشو بالتمر المطحون مع قرفة بلا إضافة سكر. ملي يطيب، ما ترشوش بالعسل.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
  {
    name: "غريبية صحية",
    desc: "الغريبية تقدر تديرها بالطحين الكامل، زيت نباتي صحي، وتحليها بستيفيا أو محلي طبيعي قليل.",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
  },
];

const generalTips = [
  "حاول تاكل وجبات صغيرة ومقسمة طول النهار",
  "نقص السكر والحلويات",
  "زيد في الخضرة والفواكه",
  "شرب الماء بزاف",
  "تجنب الأكل المقلي والدهون المشبعة",
  "اختار الحبوب الكاملة بدل المكررة",
];

export default function Regime() {
  return (
    <Layout title="الريجيم" backHref="/conseils">
      <div className="space-y-5">
        <div className="bg-card border border-card-border rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-foreground">نصائح عامة</h2>
            <SpeakButton text={generalTipsText} />
          </div>
          <ul className="space-y-2">
            {generalTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                <span className="text-primary mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h2 className="text-base font-bold mb-4 text-foreground">وصفات صحية للحلويات</h2>
          <div className="space-y-4">
            {recipes.map((r, i) => (
              <div
                key={i}
                data-testid={`recipe-card-${i}`}
                className={`p-4 rounded-xl border ${r.bg} ${r.border}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`font-bold text-sm ${r.color}`}>{r.name}</h3>
                  <SpeakButton text={r.name + ". " + r.desc} />
                </div>
                <p className="text-sm text-foreground/85 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-card-border rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="font-bold text-base text-foreground">شوف الفيديو</h3>
          </div>
          <div className="aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/GWuEtRzsfAo"
              title="ريجيم السكري"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
