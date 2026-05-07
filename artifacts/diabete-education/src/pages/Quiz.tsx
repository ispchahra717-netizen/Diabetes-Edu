import { useState } from "react";
import { Layout } from "@/components/Layout";
import { speakSentence } from "@/hooks/useSpeech";

const questions = [
  {
    q: "ما هو أول عرض من أعراض نقص السكر؟",
    options: ["عطش شديد", "تعرق ورجفة", "ألم في الصدر", "تورم القدمين"],
    answer: 1,
    explanation: "أعراض نقص السكر هي: تعرق، رجفة، جوع شديد، ودوخة.",
  },
  {
    q: "ما هو المستوى الطبيعي للسكر في الدم؟",
    options: ["0.3 – 0.5 g/L", "0.7 – 1.1 g/L", "1.5 – 2.0 g/L", "2.5 – 3.0 g/L"],
    answer: 1,
    explanation: "المستوى الطبيعي للسكر في الدم هو بين 0.7 و 1.1 غرام لكل لتر.",
  },
  {
    q: "ماذا تفعل عند نقص السكر؟",
    options: ["خذ الأنسولين", "تناول قطعة سكر وانتظر 15 دقيقة", "اشرب ماء فقط", "نم مباشرة"],
    answer: 1,
    explanation: "عند نقص السكر: تناول قطعة سكر، انتظر 15 دقيقة، ثم أعد القياس.",
  },
  {
    q: "أي من هذه الأطعمة مناسب لمريض السكري؟",
    options: ["حلويات وعصائر", "خبز أبيض بزاف", "خضرة وحبوب كاملة", "مشروبات غازية"],
    answer: 2,
    explanation: "الخضرة والحبوب الكاملة هي الأفضل لمريض السكري لأنها تحتوي على ألياف وتبطئ امتصاص السكر.",
  },
  {
    q: "كم مرة في الأسبوع يُنصح مريض السكري بممارسة الرياضة؟",
    options: ["مرة واحدة", "مرتان", "3 إلى 5 مرات", "لا يُنصح بالرياضة"],
    answer: 2,
    explanation: "يُنصح بممارسة الرياضة 3 إلى 5 مرات في الأسبوع لمدة 30 دقيقة على الأقل.",
  },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[current];

  function choose(i: number) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answer) setScore((s) => s + 1);
    speakSentence(q.explanation, "ar");
  }

  function next() {
    if (current + 1 >= questions.length) {
      setDone(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  }

  function restart() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <Layout title="اختبار سريع" backHref="/">
        <div className="flex flex-col items-center gap-6 py-8">
          <div className="text-6xl">{pct >= 80 ? "🏆" : pct >= 60 ? "👍" : "📚"}</div>
          <h2 className="text-xl font-bold text-foreground">النتيجة</h2>
          <div className="bg-card border border-card-border rounded-2xl p-6 w-full text-center space-y-2">
            <p className="text-4xl font-bold text-primary">{score} / {questions.length}</p>
            <p className="text-muted-foreground">{pct}% إجابات صحيحة</p>
            <p className="text-sm mt-2 text-foreground/80">
              {pct >= 80 ? "ممتاز! معلوماتك عن السكري كويسة." : pct >= 60 ? "كويس! كمل تتعلم." : "راجع الدروس وحاول مرة ثانية."}
            </p>
          </div>
          <button
            type="button"
            onClick={restart}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-colors"
          >
            ابدأ من جديد
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="اختبار سريع" backHref="/">
      <div className="space-y-5">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>سؤال {current + 1} من {questions.length}</span>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i < current ? "bg-primary" : i === current ? "bg-primary/60" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <p className="text-base font-semibold text-foreground leading-relaxed">
            🧠 {q.q}
          </p>
        </div>

        <div className="space-y-3">
          {q.options.map((opt, i) => {
            let style = "bg-card border-card-border text-foreground";
            if (selected !== null) {
              if (i === q.answer) style = "bg-emerald-500/20 border-emerald-500/50 text-emerald-300";
              else if (i === selected) style = "bg-red-500/20 border-red-500/50 text-red-300";
            }
            return (
              <button
                key={i}
                type="button"
                onClick={() => choose(i)}
                className={`w-full text-right p-4 rounded-xl border transition-all font-medium text-sm ${style} ${selected === null ? "hover:bg-secondary hover:border-border cursor-pointer" : "cursor-default"}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className={`p-4 rounded-xl text-sm leading-relaxed ${selected === q.answer ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300" : "bg-red-500/10 border border-red-500/30 text-red-300"}`}>
            <span className="font-bold">{selected === q.answer ? "✅ صح!" : "❌ غلط!"}</span>{" "}
            {q.explanation}
          </div>
        )}

        {selected !== null && (
          <button
            type="button"
            onClick={next}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-colors"
          >
            {current + 1 >= questions.length ? "شوف النتيجة" : "السؤال الموالي ←"}
          </button>
        )}
      </div>
    </Layout>
  );
}
