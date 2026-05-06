import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { ScanFace, Upload, Sparkles, Droplets, Sun, Activity } from "lucide-react";

export const Route = createFileRoute("/skin")({
  head: () => ({
    meta: [
      { title: "AI Skin Analyzer — NOUVELIFE" },
      { name: "description", content: "Upload a selfie and let LUMI AI analyze your skin." },
    ],
  }),
  component: SkinPage,
});

function SkinPage() {
  const { t, lang } = useI18n();
  const [img, setImg] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function pick(file: File) {
    const url = URL.createObjectURL(file);
    setImg(url);
    setDone(false);
  }

  function analyze() {
    if (!img) return;
    setScanning(true);
    setDone(false);
    setTimeout(() => {
      setScanning(false);
      setDone(true);
    }, 2800);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">AI · Vision</p>
        <h1 className="text-4xl md:text-6xl font-light text-gradient-emerald mb-4">
          {lang === "ar" ? "محلّل البشرة الذكي" : "AI Skin Analyzer"}
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {lang === "ar"
            ? "ارفعي صورة سيلفي وستحلّل لومي بشرتكِ خلال ثوانٍ — ترطيب، مسامات، تصبغات، وأكثر."
            : "Upload a selfie. LUMI scans your skin in seconds — hydration, pores, pigmentation, and more."}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Upload + scan area */}
        <div className="glass-strong rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute inset-0 grid-mesh opacity-30" />
          <div className="relative aspect-square rounded-2xl border border-dashed border-[oklch(0.82_0.13_88_/_0.3)] flex items-center justify-center overflow-hidden">
            {img ? (
              <>
                <img src={img} alt="selfie" className="absolute inset-0 w-full h-full object-cover" />
                {scanning && (
                  <>
                    <div className="absolute inset-0 bg-gradient-emerald opacity-20" />
                    <div className="absolute inset-x-0 h-1 bg-gold animate-scan glow-gold" />
                    <div className="absolute inset-0 grid-mesh opacity-50" />
                  </>
                )}
              </>
            ) : (
              <div className="text-center text-muted-foreground">
                <ScanFace className="h-16 w-16 mx-auto mb-3 text-gold opacity-60" />
                <p className="text-sm">{t("upload_selfie")}</p>
              </div>
            )}
          </div>
          <div className="relative flex gap-3 mt-5">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => e.target.files?.[0] && pick(e.target.files[0])}
            />
            <button
              onClick={() => fileRef.current?.click()}
              className="glass-strong rounded-full px-5 py-3 text-sm flex-1 inline-flex items-center justify-center gap-2 hover:glow-emerald transition-all"
            >
              <Upload className="h-4 w-4" /> {t("upload_selfie")}
            </button>
            <button
              onClick={analyze}
              disabled={!img || scanning}
              className="bg-gradient-gold text-accent-foreground rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-40 hover:glow-gold transition-all flex items-center gap-2"
            >
              <Sparkles className="h-4 w-4" />
              {scanning ? t("analyzing") : t("analyze_now")}
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <h2 className="text-xs uppercase tracking-[0.3em] text-gold">{t("results")}</h2>
          <div className="grid grid-cols-2 gap-4">
            <Metric icon={<Activity className="h-4 w-4" />} label={t("skin_score")} value={done ? "92" : "—"} suffix="/100" />
            <Metric icon={<Droplets className="h-4 w-4" />} label={t("hydration")} value={done ? "76" : "—"} suffix="%" />
            <Metric icon={<Sun className="h-4 w-4" />} label={lang === "ar" ? "نوع البشرة" : "Skin Type"} value={done ? (lang === "ar" ? "مختلطة" : "Combination") : "—"} />
            <Metric icon={<ScanFace className="h-4 w-4" />} label={lang === "ar" ? "المسامات" : "Pores"} value={done ? (lang === "ar" ? "متوسطة" : "Moderate") : "—"} />
          </div>

          <div className="glass-strong rounded-2xl p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              {lang === "ar" ? "روتين موصى به" : "Recommended Routine"}
            </p>
            {done ? (
              <ul className="space-y-2 text-sm text-foreground/85">
                <li>• {lang === "ar" ? "غسول التفتيح صباحًا ومساءً" : "Lightening Cleanser — AM & PM"}</li>
                <li>• {lang === "ar" ? "سيروم فيتامين C صباحًا" : "Lightening C Serum — AM"}</li>
                <li>• {lang === "ar" ? "كريم الحماية من الشمس SPF 50+" : "Sun Protection Cream SPF 50+"}</li>
                <li>• {lang === "ar" ? "ترطيب يومي ٢ لتر ماء + نوم ٧ ساعات" : "2L water daily + 7h sleep"}</li>
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">{lang === "ar" ? "حلّلي صورتك لعرض التوصيات." : "Analyze your photo to view recommendations."}</p>
            )}
          </div>

          <div className="glass-strong rounded-2xl p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              {lang === "ar" ? "قبل / بعد ٣٠ يومًا" : "Before / After · 30 days"}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-[oklch(0.30_0.04_158)] to-[oklch(0.20_0.02_158)] grid-mesh opacity-70" />
              <div className="aspect-square rounded-xl bg-gradient-emerald glow-emerald" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ icon, label, value, suffix }: { icon: React.ReactNode; label: string; value: string; suffix?: string }) {
  return (
    <div className="glass-strong rounded-2xl p-4">
      <div className="flex items-center gap-2 text-gold mb-1.5">
        {icon}
        <p className="text-[10px] uppercase tracking-[0.25em]">{label}</p>
      </div>
      <p className="text-2xl font-light text-gradient-gold">
        {value}
        {suffix && <span className="text-xs text-muted-foreground ms-1">{suffix}</span>}
      </p>
    </div>
  );
}