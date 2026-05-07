import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";

const STORAGE_KEY = "objectifs-sante";

interface Goals {
  sugarMin: string;
  sugarMax: string;
  hba1c: string;
  poids: string;
  sport: string;
  eau: string;
}

const DEFAULT: Goals = {
  sugarMin: "0.8",
  sugarMax: "1.2",
  hba1c: "7",
  poids: "",
  sport: "3",
  eau: "8",
};

export default function Objectifs() {
  const [goals, setGoals] = useState<Goals>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : DEFAULT;
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  }, [goals]);

  function update(key: keyof Goals, value: string) {
    setGoals((g) => ({ ...g, [key]: value }));
    setSaved(false);
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <Layout title="الأهداف الشخصية" backHref="/">
      <div className="space-y-4">
        <div className="bg-card border border-card-border rounded-2xl p-5 space-y-4">
          <h2 className="font-bold text-base text-primary">🎯 أهداف السكر</h2>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">هدف السكر (g/L)</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="0.1"
                value={goals.sugarMin}
                onChange={(e) => update("sugarMin", e.target.value)}
                className="w-full rounded-lg border border-border bg-input text-foreground px-3 py-2 text-sm"
                dir="ltr"
                placeholder="0.8"
              />
              <span className="text-muted-foreground text-sm shrink-0">–</span>
              <input
                type="number"
                step="0.1"
                value={goals.sugarMax}
                onChange={(e) => update("sugarMax", e.target.value)}
                className="w-full rounded-lg border border-border bg-input text-foreground px-3 py-2 text-sm"
                dir="ltr"
                placeholder="1.2"
              />
            </div>
            <p className="text-xs text-muted-foreground">الهدف الافتراضي: 0.8 – 1.2 g/L</p>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">هدف HbA1c (%)</label>
            <input
              type="number"
              step="0.1"
              value={goals.hba1c}
              onChange={(e) => update("hba1c", e.target.value)}
              className="w-full rounded-lg border border-border bg-input text-foreground px-3 py-2 text-sm"
              dir="ltr"
              placeholder="7"
            />
            <p className="text-xs text-muted-foreground">الهدف الطبي الموصى به: أقل من 7%</p>
          </div>
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-5 space-y-4">
          <h2 className="font-bold text-base text-emerald-400">🏃 أهداف النشاط</h2>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">الرياضة (مرات في الأسبوع)</label>
            <input
              type="number"
              min="0"
              max="7"
              value={goals.sport}
              onChange={(e) => update("sport", e.target.value)}
              className="w-full rounded-lg border border-border bg-input text-foreground px-3 py-2 text-sm"
              dir="ltr"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">الماء (أكواب في اليوم)</label>
            <input
              type="number"
              min="0"
              max="20"
              value={goals.eau}
              onChange={(e) => update("eau", e.target.value)}
              className="w-full rounded-lg border border-border bg-input text-foreground px-3 py-2 text-sm"
              dir="ltr"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">هدف الوزن (kg) — اختياري</label>
            <input
              type="number"
              value={goals.poids}
              onChange={(e) => update("poids", e.target.value)}
              className="w-full rounded-lg border border-border bg-input text-foreground px-3 py-2 text-sm"
              dir="ltr"
              placeholder="اختياري"
            />
          </div>
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-4">
          <h3 className="font-bold text-sm text-foreground mb-3">📊 أهدافك الحالية</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 text-center">
              <p className="text-muted-foreground text-xs">السكر المستهدف</p>
              <p className="font-bold text-primary mt-1">{goals.sugarMin} – {goals.sugarMax} g/L</p>
            </div>
            <div className="bg-emerald-400/10 border border-emerald-400/20 rounded-xl p-3 text-center">
              <p className="text-muted-foreground text-xs">HbA1c</p>
              <p className="font-bold text-emerald-400 mt-1">{goals.hba1c}%</p>
            </div>
            <div className="bg-amber-400/10 border border-amber-400/20 rounded-xl p-3 text-center">
              <p className="text-muted-foreground text-xs">رياضة</p>
              <p className="font-bold text-amber-400 mt-1">{goals.sport}× / أسبوع</p>
            </div>
            <div className="bg-cyan-400/10 border border-cyan-400/20 rounded-xl p-3 text-center">
              <p className="text-muted-foreground text-xs">ماء</p>
              <p className="font-bold text-cyan-400 mt-1">{goals.eau} أكواب / يوم</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={save}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-colors"
        >
          {saved ? "✅ تم الحفظ!" : "حفظ الأهداف"}
        </button>
      </div>
    </Layout>
  );
}
