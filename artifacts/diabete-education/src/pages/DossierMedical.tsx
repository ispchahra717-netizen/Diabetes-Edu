import { useState, useRef, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { speakSentence } from "@/hooks/useSpeech";

const STORAGE_KEY = "dossier-medical-files";

interface MedicalFile {
  id: string;
  name: string;
  type: string;
  date: string;
  dataUrl: string;
}

function loadFiles(): MedicalFile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFiles(files: MedicalFile[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
}

export default function DossierMedical() {
  const [files, setFiles] = useState<MedicalFile[]>(loadFiles);
  const [preview, setPreview] = useState<MedicalFile | null>(null);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveFiles(files);
  }, [files]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const reader = new FileReader();
    reader.onload = () => {
      const newFile: MedicalFile = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type,
        date: new Date().toLocaleDateString("ar-DZ"),
        dataUrl: reader.result as string,
      };
      setFiles((prev) => [newFile, ...prev]);
      setUploading(false);
      speakSentence(`تم تحميل الملف: ${file.name}`, "ar");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function deleteFile(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    if (preview?.id === id) setPreview(null);
  }

  const isImage = (type: string) => type.startsWith("image/");

  return (
    <Layout title="الملف الطبي" backHref="/">
      <div className="space-y-4">
        <div className="bg-card border border-card-border rounded-2xl p-5 text-sm text-foreground/90 leading-relaxed">
          <p>
            احفظ وصفاتك وتحاليلك وصور ملفك الطبي هنا مباشرة من هاتفك.{" "}
            <button
              type="button"
              onClick={() => speakSentence("احفظ وصفاتك وتحاليلك وصور ملفك الطبي هنا مباشرة من هاتفك.", "ar")}
              className="inline text-base hover:opacity-70"
            >
              🔊
            </button>
          </p>
        </div>

        <button
          id="scanMedicalFile"
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-primary/10 border-2 border-dashed border-primary/40 text-primary font-bold text-base hover:bg-primary/20 transition-all disabled:opacity-50"
        >
          {uploading ? (
            <span className="animate-pulse">⏳ جاري التحميل...</span>
          ) : (
            <>
              <span className="text-2xl">📷</span>
              <span>مسح ملف طبي</span>
            </>
          )}
        </button>

        <input
          ref={inputRef}
          id="uploadMedicalFile"
          type="file"
          accept="image/*,application/pdf"
          className="hidden"
          onChange={handleFileChange}
        />

        {preview && (
          <div className="bg-card border border-primary/30 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <h3 className="font-bold text-sm text-primary truncate flex-1 ml-2">{preview.name}</h3>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="text-muted-foreground hover:text-foreground text-lg shrink-0"
              >
                ✕
              </button>
            </div>
            {isImage(preview.type) ? (
              <img
                src={preview.dataUrl}
                alt={preview.name}
                className="w-full max-h-80 object-contain bg-black/20"
              />
            ) : (
              <div className="p-6 text-center text-muted-foreground">
                <span className="text-5xl">📄</span>
                <p className="mt-3 text-sm">{preview.name}</p>
                <a
                  href={preview.dataUrl}
                  download={preview.name}
                  className="mt-3 inline-block text-primary text-sm hover:underline"
                >
                  تحميل الملف ⬇️
                </a>
              </div>
            )}
          </div>
        )}

        {files.length > 0 ? (
          <div className="space-y-2">
            <h3 className="font-bold text-sm text-foreground px-1">الملفات المحفوظة ({files.length})</h3>
            {files.map((f) => (
              <div
                key={f.id}
                className="flex items-center gap-3 bg-card border border-card-border rounded-xl p-3 transition-all hover:border-border"
              >
                <button
                  type="button"
                  onClick={() => setPreview(f)}
                  className="flex items-center gap-3 flex-1 text-right min-w-0"
                >
                  {isImage(f.type) ? (
                    <img
                      src={f.dataUrl}
                      alt={f.name}
                      className="w-12 h-12 rounded-lg object-cover shrink-0 border border-border"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-2xl">
                      📄
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{f.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{f.date}</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => deleteFile(f.id)}
                  className="shrink-0 text-muted-foreground hover:text-red-400 transition-colors p-1"
                  title="حذف"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-card border border-card-border rounded-2xl p-8 text-center text-muted-foreground text-sm">
            <span className="text-4xl block mb-3">📂</span>
            <p>ما كاين حتى ملف محفوظ بعد.</p>
            <p className="mt-1">اضغط على الزر باش تضيف أول ملف.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
