import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Bell } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Reminder {
  id: string;
  title: string;
  datetime: string;
}

const STORAGE_KEY = "diabetes_reminders";

export default function Rappels() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [title, setTitle] = useState("");
  const [datetime, setDatetime] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setReminders(JSON.parse(saved));
  }, []);

  function save(updated: Reminder[]) {
    setReminders(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !datetime) return;
    const newReminder: Reminder = { id: Date.now().toString(), title, datetime };
    save([...reminders, newReminder]);
    setTitle("");
    setDatetime("");
    toast({ title: "تم إضافة التذكير", description: title });
  }

  function deleteReminder(id: string) {
    save(reminders.filter((r) => r.id !== id));
  }

  function formatDatetime(dt: string) {
    if (!dt) return "";
    const d = new Date(dt);
    return d.toLocaleString("ar-DZ", { dateStyle: "medium", timeStyle: "short" });
  }

  return (
    <Layout title="تذكيرات" backHref="/">
      <div className="space-y-5">
        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h2 className="text-base font-bold mb-4 text-foreground">إضافة تذكير جديد</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="reminder-title">عنوان التذكير</Label>
              <Input
                id="reminder-title"
                data-testid="input-reminder-title"
                type="text"
                placeholder="مثال: حقن الأنسولين"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-input border-border"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reminder-datetime">التاريخ والوقت</Label>
              <Input
                id="reminder-datetime"
                data-testid="input-reminder-datetime"
                type="datetime-local"
                value={datetime}
                onChange={(e) => setDatetime(e.target.value)}
                className="bg-input border-border"
                dir="ltr"
              />
            </div>
            <Button
              type="submit"
              data-testid="btn-add-reminder"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              أضف التذكير
            </Button>
          </form>
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-5">
          <h2 className="text-base font-bold mb-4 text-foreground">قائمة التذكيرات</h2>
          {reminders.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm flex flex-col items-center gap-2">
              <Bell size={32} className="opacity-30" />
              <p>لا توجد تذكيرات بعد</p>
            </div>
          ) : (
            <ul className="space-y-2" data-testid="reminders-list">
              {reminders.map((r) => (
                <li
                  key={r.id}
                  data-testid={`reminder-item-${r.id}`}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-secondary border border-border"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">{r.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{formatDatetime(r.datetime)}</p>
                  </div>
                  <button
                    data-testid={`btn-delete-reminder-${r.id}`}
                    onClick={() => deleteReminder(r.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Layout>
  );
}
