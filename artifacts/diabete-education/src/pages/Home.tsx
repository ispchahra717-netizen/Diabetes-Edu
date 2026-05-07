import { useState } from "react";
import { Link } from "wouter";
import { Bell, Lightbulb, Phone, BookOpen, Activity, Brain, AlertTriangle, Target, HelpCircle, FolderOpen } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

type ModalView = "options" | "login" | "register";

const MAIN_CARDS = [
  {
    href: "/conseils",
    icon: <Lightbulb size={36} />,
    label: "التوجيهات والنصائح",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
    hoverBorder: "hover:border-cyan-400/50",
  },
  {
    href: "/rappels",
    icon: <Bell size={36} />,
    label: "تذكيرات",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
    hoverBorder: "hover:border-amber-400/50",
  },
  {
    href: "/diabete",
    icon: <BookOpen size={36} />,
    label: "ماهو السكري",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
    hoverBorder: "hover:border-emerald-400/50",
  },
  {
    href: "/contact",
    icon: <Phone size={36} />,
    label: "الاتصال",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/20",
    hoverBorder: "hover:border-red-400/50",
  },
  {
    href: "/mesure",
    icon: <Activity size={36} />,
    label: "قياس السكري اليومي",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
    hoverBorder: "hover:border-violet-400/50",
  },
  {
    href: "/quiz",
    icon: <Brain size={36} />,
    label: "اختبار سريع",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/20",
    hoverBorder: "hover:border-pink-400/50",
  },
  {
    href: "/urgence",
    icon: <AlertTriangle size={36} />,
    label: "الطوارئ",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/20",
    hoverBorder: "hover:border-red-400/50",
  },
  {
    href: "/objectifs",
    icon: <Target size={36} />,
    label: "الأهداف الشخصية",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
    hoverBorder: "hover:border-emerald-400/50",
  },
  {
    href: "/probleme",
    icon: <HelpCircle size={36} />,
    label: "مشكلة حقيقية",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/20",
    hoverBorder: "hover:border-orange-400/50",
  },
  {
    href: "/dossier",
    icon: <FolderOpen size={36} />,
    label: "الملف الطبي",
    color: "text-sky-400",
    bg: "bg-sky-400/10",
    border: "border-sky-400/20",
    hoverBorder: "hover:border-sky-400/50",
  },
];

export default function Home() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<ModalView>("options");
  const [loginEmail, setLoginEmail] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regFirstName, setRegFirstName] = useState("");
  const [regLastName, setRegLastName] = useState("");
  const [regAge, setRegAge] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const { toast } = useToast();

  function handleOpen() {
    setView("options");
    setOpen(true);
  }

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    toast({ title: "تم تسجيل الدخول", description: `مرحبا بك ${loginEmail}` });
    setOpen(false);
  }

  function handleRegisterSubmit(e: React.FormEvent) {
    e.preventDefault();
    toast({ title: "تم التسجيل", description: `مرحبا ${regFirstName} ${regLastName}!` });
    setOpen(false);
  }

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <header className="flex items-center justify-between px-5 py-4 border-b border-border bg-background/90 backdrop-blur sticky top-0 z-10">
        <Button
          data-testid="btn-open-patient-modal"
          onClick={handleOpen}
          variant="outline"
          size="sm"
          className="text-sm border-primary/40 text-primary hover:bg-primary/10"
        >
          تسجيل المريض
        </Button>
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-foreground">تعليم السكري</span>
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            ط
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-8">
        <div className="grid grid-cols-2 gap-4">
          {MAIN_CARDS.map((card) => (
            <Link key={card.href} href={card.href}>
              <div
                data-testid={`card-main-${card.href.replace("/", "")}`}
                className={`flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border cursor-pointer transition-all duration-200
                  ${card.bg} ${card.border} ${card.hoverBorder}
                  hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]`}
              >
                <span className={card.color}>{card.icon}</span>
                <h3 className={`text-sm font-bold text-center ${card.color}`}>{card.label}</h3>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <footer className="border-t border-border py-4 text-center text-xs text-muted-foreground space-y-1 bg-background/60">
        <p>Final Year Project - Paramedical Student</p>
        <p>Miloua Rekia &nbsp;|&nbsp; Ouarghi Amira Chahrazed</p>
        <p>infspm - 2026</p>
      </footer>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="bg-card border-card-border text-foreground max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-right">
              {view === "options" && "اختر الخيار"}
              {view === "login" && "تسجيل الدخول"}
              {view === "register" && "تسجيل جديد"}
            </DialogTitle>
          </DialogHeader>

          {view === "options" && (
            <div className="flex flex-col gap-3 pt-2">
              <Button
                data-testid="btn-login-option"
                onClick={() => setView("login")}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                تسجيل الدخول
              </Button>
              <Button
                data-testid="btn-register-option"
                onClick={() => setView("register")}
                variant="outline"
                className="w-full border-primary/40 text-primary hover:bg-primary/10"
              >
                تسجيل جديد
              </Button>
            </div>
          )}

          {view === "login" && (
            <form onSubmit={handleLoginSubmit} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="login-email">البريد الإلكتروني</Label>
                <Input
                  id="login-email"
                  data-testid="input-login-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="bg-input border-border"
                  dir="ltr"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" data-testid="btn-login-submit" className="flex-1 bg-primary text-primary-foreground">
                  دخول
                </Button>
                <Button type="button" variant="ghost" onClick={() => setView("options")} className="flex-1">
                  رجوع
                </Button>
              </div>
            </form>
          )}

          {view === "register" && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="reg-email">البريد الإلكتروني</Label>
                <Input id="reg-email" data-testid="input-reg-email" type="email" required value={regEmail} onChange={(e) => setRegEmail(e.target.value)} className="bg-input border-border" dir="ltr" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-first">الاسم</Label>
                <Input id="reg-first" data-testid="input-reg-firstname" type="text" required value={regFirstName} onChange={(e) => setRegFirstName(e.target.value)} className="bg-input border-border" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-last">اللقب</Label>
                <Input id="reg-last" data-testid="input-reg-lastname" type="text" required value={regLastName} onChange={(e) => setRegLastName(e.target.value)} className="bg-input border-border" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-age">العمر</Label>
                <Input id="reg-age" data-testid="input-reg-age" type="number" required value={regAge} onChange={(e) => setRegAge(e.target.value)} className="bg-input border-border" dir="ltr" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-phone">رقم الهاتف</Label>
                <Input id="reg-phone" data-testid="input-reg-phone" type="tel" value={regPhone} onChange={(e) => setRegPhone(e.target.value)} className="bg-input border-border" dir="ltr" />
              </div>
              <div className="flex gap-2 pt-1">
                <Button type="submit" data-testid="btn-register-submit" className="flex-1 bg-primary text-primary-foreground">
                  حفظ
                </Button>
                <Button type="button" variant="ghost" onClick={() => setView("options")} className="flex-1">
                  رجوع
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
