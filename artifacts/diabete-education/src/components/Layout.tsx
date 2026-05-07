import { ReactNode } from "react";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { useFontSize } from "@/hooks/useFontSize";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  backHref?: string;
  showHeader?: boolean;
}

export function Layout({ children, title, backHref, showHeader = true }: LayoutProps) {
  const { increase, decrease } = useFontSize();

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      {showHeader && (
        <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur border-b border-border gap-2">
          {backHref ? (
            <Link href={backHref}>
              <button
                data-testid="btn-back"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <ChevronRight size={16} />
                <span>رجوع</span>
              </button>
            </Link>
          ) : (
            <div />
          )}

          {title && (
            <h1 className="text-base font-bold text-foreground flex-1 text-center">{title}</h1>
          )}

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={increase}
              title="تكبير الخط"
              className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors text-base"
            >
              🔎
            </button>
            <button
              type="button"
              onClick={decrease}
              title="تصغير الخط"
              className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors text-base"
            >
              🔍
            </button>
          </div>
        </header>
      )}
      <main className="container mx-auto max-w-3xl px-4 py-6">
        {children}
      </main>
      <footer className="border-t border-border mt-6 py-4 text-center text-xs text-muted-foreground space-y-1 bg-background/60">
        <p>Final Year Project - Paramedical Student</p>
        <p>Miloua Rekia &nbsp;|&nbsp; Ouarghi Amira Chahrazed</p>
        <p>infspm - 2026</p>
      </footer>
    </div>
  );
}
