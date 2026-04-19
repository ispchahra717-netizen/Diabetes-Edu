import { Layout } from "@/components/Layout";
import { speakSentence } from "@/hooks/useSpeech";

const steps = [
  {
    num: "01",
    title: "وين تحقن 🔊",
    spokenText: "أماكن الحقن: تقدر تحقن في البطن، الفخذ، أو الذراع. هذه هي الأماكن الأكثر استخداماً لأنها تمتص الأنسولين بشكل جيد.",
    desc: "تقدر تحقن في البطن، الفخذ ولا الذراع. هادو هما الأماكن لي يستعملوهم بزاف.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/30",
  },
  {
    num: "02",
    title: "نظف الجلد 🔊",
    spokenText: "تنظيف الجلد: قبل الحقن، نظف المنطقة بقطنة مبللة بالكحول وانتظر حتى يجف تماماً لتجنب دخول الجراثيم.",
    desc: "قبل ما تحقن، لازم تنظف البلاصة بقطنة فيها كحول باش ما يدخلكش ميكروب.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/30",
  },
  {
    num: "03",
    title: "دخل الإبرة 🔊",
    spokenText: "إدخال الإبرة: أدخل الإبرة بزاوية تسعين درجة بشكل هادئ وادفع المكبس ببطء حتى تنتهي الجرعة كاملة.",
    desc: "دخل الإبرة بزاوية 90 درجة، وادفعها بشوية بلا ما تستعجل.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
  },
  {
    num: "04",
    title: "بدل البلاصة 🔊",
    spokenText: "تغيير مكان الحقن: لا تحقن دائماً في نفس المكان لتجنب التصلب والتندب في الجلد. بدل المناطق باستمرار.",
    desc: "ما تحقنش ديما في نفس البلاصة، بدل باش ما يجيكش تصلب ولا تنضر وتتالم.",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/30",
  },
];

export default function Insuline() {
  return (
    <Layout title="الانسولين" backHref="/conseils">
      <div className="space-y-4">
        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h2 className="text-base font-bold mb-1 text-foreground">خطوات حقن الأنسولين</h2>
          <p className="text-sm text-muted-foreground">اضغط على كل خطوة باش تسمع الشرح</p>
        </div>

        {steps.map((step, i) => (
          <button
            key={i}
            type="button"
            data-testid={`step-card-${i}`}
            onClick={() => speakSentence(step.spokenText, "ar")}
            className="flex gap-4 bg-card border border-card-border rounded-2xl p-5 w-full text-right transition-all hover:bg-secondary"
          >
            <div className={`shrink-0 w-10 h-10 rounded-xl ${step.bg} border ${step.border} flex items-center justify-center`}>
              <span className={`text-sm font-bold ${step.color}`}>{step.num}</span>
            </div>
            <div className="flex-1">
              <h3 className={`font-bold text-sm mb-1.5 ${step.color}`}>{step.title}</h3>
              <p className="text-sm text-foreground/85 leading-relaxed">{step.desc}</p>
            </div>
          </button>
        ))}

        <div className="bg-card border border-card-border rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="font-bold text-base text-foreground">شوف الفيديو</h3>
          </div>
          <div className="aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/GWPDmgUD2Bw"
              title="حقن الأنسولين"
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
