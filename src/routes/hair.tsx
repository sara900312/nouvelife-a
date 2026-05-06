import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { Wind, Upload, Sparkles, Droplets, Activity } from "lucide-react";

export const Route = createFileRoute("/hair")({
  head: () => ({
    meta: [
      { title: "AI Hair Diagnosis — NOUVELIFE" },
      { name: "description", content: "AI-powered hair diagnosis from a single photo." },
    ],
  }),
  component: HairPage,
});

function HairPage() {
  const { t, lang } = useI18n();
  const [img, setImg] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function analyze() {
    if (!img) return;
    setScanning(true);
    setDone(false);
    setTimeout(() => {
      setScanning(false);
      setDone(true);
    }, 2500);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">AI · Trichology</p>
        <h1 className="text-4xl md:text-6xl font-light text-gradient-emerald mb-4">
          {lang === "ar" ? "تشخيص الشعر الذكي" : "AI Hair Diagnosis"}
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {lang === "ar"
            ? "رفعتُكِ صورة لشعركِ، تكشف لومي عن الكثافة، التقصف، الجفاف وحالة فروة الرأس."
            : "Upload a photo. LUMI detects density, breakage, dryness, and scalp condition."}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="glass-strong rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute inset-0 grid-mesh opacity-30" />
          <div className="relative aspect-square rounded-2xl border border-dashed border-[oklch(0.82_0.13_88_/_0.3)] flex items-center justify-center overflow-hidden">
            {img ? (
              <>
                <img src={img} alt="hair" className="absolute inset-0 w-full h-full object-cover" />
                {scanning && (
                  <>
                    <div className="absolute inset-0 bg-gradient-emerald opacity-20" />
                    <div className="absolute inset-x-0 h-1 bg-gold animate-scan glow-gold" />
                  </>
                )}
              </>
            ) : (
              <div className="text-center text-muted-foreground">
                <Wind className="h-16 w-16 mx-auto mb-3 text-gold opacity-60" />
                <p className="text-sm">{t("upload_hair")}</p>
              </div>
            )}
          </div>
          <div className="relative flex gap-3 mt-5">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setImg(URL.createObjectURL(f));
                  setDone(false);
                }
              }}
            />
            <button
              onClick={() => fileRef.current?.click()}
              className="glass-strong rounded-full px-5 py-3 text-sm flex-1 inline-flex items-center justify-center gap-2 hover:glow-emerald transition-all"
            >
              <Upload className="h-4 w-4" /> {t("upload_hair")}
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

        <div className="space-y-4">
          <h2 className="text-xs uppercase tracking-[0.3em] text-gold">{t("results")}</h2>
          <div className="grid grid-cols-2 gap-4">
            <Stat icon={<Activity className="h-4 w-4" />} label={t("hair_health")} value={done ? "84" : "—"} suffix="/100" />
            <Stat icon={<Droplets className="h-4 w-4" />} label={lang === "ar" ? "ترطيب الشعر" : "Moisture"} value={done ? "68" : "—"} suffix="%" />
            <Stat icon={<Wind className="h-4 w-4" />} label={lang === "ar" ? "الكثافة" : "Density"} value={done ? (lang === "ar" ? "متوسطة" : "Medium") : "—"} />
            <Stat icon={<Sparkles className="h-4 w-4" />} label={lang === "ar" ? "فروة الرأس" : "Scalp"} value={done ? (lang === "ar" ? "صحية" : "Healthy") : "—"} />
          </div>
          <div className="glass-strong rounded-2xl p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              {lang === "ar" ? "نظام نوفلايف للشعر" : "Nouvelife Hair Ritual"}
            </p>
            {done ? (
              <ul className="space-y-2 text-sm text-foreground/85">
                <li>• {lang === "ar" ? "شامبو إصلاح الشعر — مرتين أسبوعيًا" : "Hair Restorative Shampoo — 2× weekly"}</li>
                <li>• {lang === "ar" ? "بلسم إصلاح الشعر بعد كل غسلة" : "Restorative Conditioner after every wash"}</li>
                <li>• {lang === "ar" ? "سيروم إصلاح الشعر قبل التصفيف الحراري" : "Restorative Serum before heat styling"}</li>
                <li>• {lang === "ar" ? "تغذية: أوميغا-3، البيوتين، البروتين" : "Nutrition: omega-3, biotin, protein"}</li>
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">{lang === "ar" ? "ارفعي صورة شعركِ لعرض التوصيات." : "Upload a photo to view recommendations."}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value, suffix }: { icon: React.ReactNode; label: string; value: string; suffix?: string }) {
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