import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Download, FileText, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Measure {
  id: string;
  date: string;
  value: string;
  note: string;
}

const STORAGE_KEY = "diabetes_measures";

function getStatus(value: number): { label: string; color: string } {
  if (value < 70) return { label: "منخفض", color: "text-blue-400" };
  if (value <= 99) return { label: "طبيعي", color: "text-emerald-400" };
  if (value <= 125) return { label: "ما قبل السكري", color: "text-amber-400" };
  return { label: "مرتفع", color: "text-red-400" };
}

export default function Mesure() {
  const [measures, setMeasures] = useState<Measure[]>([]);
  const [date, setDate] = useState("");
  const [value, setValue] = useState("");
  const [note, setNote] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setMeasures(JSON.parse(saved));
  }, []);

  function save(updated: Measure[]) {
    setMeasures(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!date || !value) return;
    const newMeasure: Measure = { id: Date.now().toString(), date, value, note };
    save([newMeasure, ...measures]);
    setValue("");
    setNote("");
    toast({ title: "تم إضافة القياس" });
  }

  function clearAll() {
    save([]);
    toast({ title: "تم مسح السجل" });
  }

  function exportCSV() {
    let csv = "التاريخ,القياس (mg/dl),ملاحظات\n";
    measures.forEach((m) => {
      csv += `${m.date},${m.value},${m.note}\n`;
    });
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "سجل_القياسات.csv";
    link.click();
  }

  function exportPDF() {
    const printWindow = window.open("", "", "height=600,width=800");
    if (!printWindow) return;
    let rows = measures.map((m) => `<tr><td>${m.date}</td><td>${m.value}</td><td>${m.note}</td></tr>`).join("");
    printWindow.document.write(`<html><head><title>سجل القياسات</title><meta charset="utf-8">
      <style>body{direction:rtl;font-family:Arial,sans-serif;}table{width:100%;border-collapse:collapse;}td,th{border:1px solid #ddd;padding:8px;text-align:right;}</style>
      </head><body><h3>سجل القياسات</h3><table><thead><tr><th>التاريخ</th><th>القياس (mg/dl)</th><th>ملاحظات</th></tr></thead><tbody>${rows}</tbody></table></body></html>`);
    printWindow.document.close();
    printWindow.print();
  }

  return (
    <Layout title="قياس السكري اليومي" backHref="/">
      <div className="space-y-5">
        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h2 className="text-base font-bold mb-4 text-foreground flex items-center gap-2">
            <Activity size={18} className="text-primary" />
            إضافة قياس جديد
          </h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="measure-date">التاريخ</Label>
              <Input
                id="measure-date"
                data-testid="input-measure-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-input border-border"
                dir="ltr"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="measure-value">القياس (mg/dl)</Label>
              <Input
                id="measure-value"
                data-testid="input-measure-value"
                type="number"
                required
                placeholder="مثال: 120"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="bg-input border-border"
                dir="ltr"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="measure-note">ملاحظات</Label>
              <Input
                id="measure-note"
                data-testid="input-measure-note"
                type="text"
                placeholder="صائم / بعد الأكل بساعتين / قبل الأكل"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="bg-input border-border"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1">
              <Button type="submit" data-testid="btn-add-measure" className="col-span-3 bg-primary text-primary-foreground hover:bg-primary/90">
                إضافة
              </Button>
              <Button type="button" data-testid="btn-clear-measures" variant="destructive" onClick={clearAll} className="gap-1.5 text-xs">
                <Trash2 size={14} />
                مسح
              </Button>
              <Button type="button" data-testid="btn-export-excel" variant="outline" onClick={exportCSV} className="gap-1.5 text-xs border-emerald-400/40 text-emerald-400 hover:bg-emerald-400/10">
                <Download size={14} />
                Excel
              </Button>
              <Button type="button" data-testid="btn-export-pdf" variant="outline" onClick={exportPDF} className="gap-1.5 text-xs border-amber-400/40 text-amber-400 hover:bg-amber-400/10">
                <FileText size={14} />
                PDF
              </Button>
            </div>
          </form>
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h2 className="text-base font-bold mb-4 text-foreground">سجل القياسات</h2>
          {measures.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm flex flex-col items-center gap-2">
              <Activity size={32} className="opacity-30" />
              <p>لا توجد قياسات بعد</p>
            </div>
          ) : (
            <div className="overflow-x-auto" data-testid="measures-table">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-muted-foreground text-xs">
                    <th className="pb-2 text-right font-medium">التاريخ</th>
                    <th className="pb-2 text-right font-medium">القياس</th>
                    <th className="pb-2 text-right font-medium">الحالة</th>
                    <th className="pb-2 text-right font-medium">ملاحظات</th>
                  </tr>
                </thead>
                <tbody>
                  {measures.map((m, i) => {
                    const status = getStatus(Number(m.value));
                    return (
                      <tr
                        key={m.id}
                        data-testid={`measure-row-${m.id}`}
                        className={`border-b border-border/50 ${i % 2 === 0 ? "" : "bg-secondary/30"}`}
                      >
                        <td className="py-2.5 text-foreground">{m.date}</td>
                        <td className="py-2.5 font-bold text-foreground">{m.value} mg/dl</td>
                        <td className={`py-2.5 font-semibold ${status.color}`}>{status.label}</td>
                        <td className="py-2.5 text-muted-foreground">{m.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-4">
          <h3 className="text-sm font-bold mb-3 text-foreground">مرجع القياسات (mg/dl)</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-blue-400/10 border border-blue-400/20">
              <div className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
              <span className="text-blue-400 font-medium">أقل من 70</span>
              <span className="text-muted-foreground">منخفض</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-400/10 border border-emerald-400/20">
              <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="text-emerald-400 font-medium">70 - 99</span>
              <span className="text-muted-foreground">طبيعي</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-400/10 border border-amber-400/20">
              <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
              <span className="text-amber-400 font-medium">100 - 125</span>
              <span className="text-muted-foreground">ما قبل السكري</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-red-400/10 border border-red-400/20">
              <div className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
              <span className="text-red-400 font-medium">126+</span>
              <span className="text-muted-foreground">مرتفع</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
