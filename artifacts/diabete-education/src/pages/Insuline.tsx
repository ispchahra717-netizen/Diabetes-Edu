import { Layout } from "@/components/Layout";
import { SpeakButton } from "@/components/SpeakButton";

const steps = [
  {
    num: "01",
    title: "وين تحقن",
    desc: "تقدر تحقن في البطن، الفخذ ولا الذراع. هادو هما الأماكن لي يستعملوهم بزاف.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/30",
  },
  {
    num: "02",
    title: "نظف الجلد",
    desc: "قبل ما تحقن، لازم تنظف البلاصة بقطنة فيها كحول باش ما يدخلكش ميكروب.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/30",
  },
  {
    num: "03",
    title: "دخل الإبرة",
    desc: "دخل الإبرة بزاوية 90 درجة، وادفعها بشوية بلا ما تستعجل.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
  },
  {
    num: "04",
    title: "بدل البلاصة",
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
          <p className="text-sm text-muted-foreground">اتبع هذه الخطوات بشكل صحيح لضمان فعالية العلاج</p>
        </div>

        {steps.map((step, i) => (
          <div
            key={i}
            data-testid={`step-card-${i}`}
            className="flex gap-4 bg-card border border-card-border rounded-2xl p-5"
          >
            <div className={`shrink-0 w-10 h-10 rounded-xl ${step.bg} border ${step.border} flex items-center justify-center`}>
              <span className={`text-sm font-bold ${step.color}`}>{step.num}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1.5">
                <h3 className={`font-bold text-sm ${step.color}`}>{step.title}</h3>
                <SpeakButton text={step.title + ". " + step.desc} />
              </div>
              <p className="text-sm text-foreground/85 leading-relaxed">{step.desc}</p>
            </div>
          </div>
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
