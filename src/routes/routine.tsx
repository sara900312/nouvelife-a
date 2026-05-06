import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { Sun, Moon, CalendarDays, Sparkles } from "lucide-react";

export const Route = createFileRoute("/routine")({
  head: () => ({
    meta: [
      { title: "Smart Routine Builder — NOUVELIFE" },
      { name: "description", content: "AI-built personalized beauty routine." },
    ],
  }),
  component: RoutinePage,
});

function RoutinePage() {
  const { t, lang } = useI18n();
  const [skin, setSkin] = useState("combination");
  const [age, setAge] = useState("25");
  const [hair, setHair] = useState("dry");
  const [generated, setGenerated] = useState(false);

  const labels = {
    skin_type: { ar: "نوع البشرة", en: "Skin Type" },
    age: { ar: "العمر", en: "Age" },
    hair_type: { ar: "نوع الشعر", en: "Hair Type" },
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">AI · Personalization</p>
        <h1 className="text-4xl md:text-6xl font-light text-gradient-emerald mb-4">
          {t("routine_title")}
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{t("routine_sub")}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="glass-strong rounded-3xl p-6 space-y-5">
          <Field label={lang === "ar" ? labels.skin_type.ar : labels.skin_type.en}>
            <select value={skin} onChange={(e) => setSkin(e.target.value)} className="w-full bg-transparent rounded-xl px-3 py-2 border border-[oklch(1_0_0_/_0.1)] text-sm">
              <option className="bg-background" value="oily">{lang === "ar" ? "دهنية" : "Oily"}</option>
              <option className="bg-background" value="dry">{lang === "ar" ? "جافة" : "Dry"}</option>
              <option className="bg-background" value="combination">{lang === "ar" ? "مختلطة" : "Combination"}</option>
              <option className="bg-background" value="sensitive">{lang === "ar" ? "حساسة" : "Sensitive"}</option>
            </select>
          </Field>
          <Field label={lang === "ar" ? labels.age.ar : labels.age.en}>
            <input value={age} onChange={(e) => setAge(e.target.value)} type="number" className="w-full bg-transparent rounded-xl px-3 py-2 border border-[oklch(1_0_0_/_0.1)] text-sm" />
          </Field>
          <Field label={lang === "ar" ? labels.hair_type.ar : labels.hair_type.en}>
            <select value={hair} onChange={(e) => setHair(e.target.value)} className="w-full bg-transparent rounded-xl px-3 py-2 border border-[oklch(1_0_0_/_0.1)] text-sm">
              <option className="bg-background" value="dry">{lang === "ar" ? "جاف" : "Dry"}</option>
              <option className="bg-background" value="oily">{lang === "ar" ? "دهني" : "Oily"}</option>
              <option className="bg-background" value="normal">{lang === "ar" ? "عادي" : "Normal"}</option>
              <option className="bg-background" value="damaged">{lang === "ar" ? "تالف" : "Damaged"}</option>
            </select>
          </Field>
          <button
            onClick={() => setGenerated(true)}
            className="bg-gradient-gold text-accent-foreground rounded-full w-full px-6 py-3 text-sm font-semibold hover:glow-gold transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="h-4 w-4" />
            {t("generate_routine")}
          </button>
        </div>

        <div className="lg:col-span-2 grid gap-5 sm:grid-cols-2">
          <RoutineCard icon={<Sun className="h-5 w-5" />} title={t("morning")}>
            {generated ? (
              <ol className="space-y-2.5 text-sm">
                <Step n="1">{lang === "ar" ? "غسول التفتيح" : "Lightening Cleanser"}</Step>
                <Step n="2">{lang === "ar" ? "سيروم فيتامين C" : "Lightening C Serum"}</Step>
                <Step n="3">{lang === "ar" ? "كريم الحماية SPF 50+" : "Sun Protection SPF 50+"}</Step>
              </ol>
            ) : <Empty />}
          </RoutineCard>

          <RoutineCard icon={<Moon className="h-5 w-5" />} title={t("evening")}>
            {generated ? (
              <ol className="space-y-2.5 text-sm">
                <Step n="1">{lang === "ar" ? "غسول التفتيح" : "Lightening Cleanser"}</Step>
                <Step n="2">{lang === "ar" ? "سيروم فيتامين C" : "Lightening C Serum"}</Step>
                <Step n="3">{lang === "ar" ? "ترطيب وفقًا لنوع البشرة" : "Moisturize per skin type"}</Step>
              </ol>
            ) : <Empty />}
          </RoutineCard>

          <RoutineCard icon={<CalendarDays className="h-5 w-5" />} title={t("weekly")}>
            {generated ? (
              <ul className="space-y-2.5 text-sm">
                <li>• {lang === "ar" ? "تقشير لطيف ١-٢ مرة" : "Gentle exfoliation 1–2× weekly"}</li>
                <li>• {lang === "ar" ? "ماسك ترطيب الشعر" : "Hair hydration mask"}</li>
                <li>• {lang === "ar" ? "اختبار تحسس قبل أي منتج جديد" : "Patch-test new products"}</li>
              </ul>
            ) : <Empty />}
          </RoutineCard>

          <RoutineCard icon={<Sparkles className="h-5 w-5" />} title={lang === "ar" ? "نصائح ذكية" : "Smart Lifestyle"}>
            {generated ? (
              <ul className="space-y-2.5 text-sm">
                <li>• {lang === "ar" ? "٢ لتر ماء يوميًا" : "2L water daily"}</li>
                <li>• {lang === "ar" ? "نوم ٧–٩ ساعات" : "7–9h sleep"}</li>
                <li>• {lang === "ar" ? "أوميغا-3 وخضار ورقية" : "Omega-3 & leafy greens"}</li>
                <li>• {lang === "ar" ? "SPF يوميًا حتى داخل المنزل" : "SPF daily, even indoors"}</li>
              </ul>
            ) : <Empty />}
          </RoutineCard>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.3em] text-gold">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function RoutineCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="glass-strong rounded-3xl p-6 hover:glow-emerald transition-all">
      <div className="flex items-center gap-2 text-gold mb-4">
        {icon}
        <h3 className="text-sm uppercase tracking-[0.3em]">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Step({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3 items-start">
      <span className="h-6 w-6 rounded-full bg-gradient-emerald flex items-center justify-center text-xs shrink-0">{n}</span>
      <span>{children}</span>
    </li>
  );
}

function Empty() {
  const { lang } = useI18n();
  return <p className="text-sm text-muted-foreground italic">{lang === "ar" ? "ولّدي روتينكِ لعرض التفاصيل." : "Generate your routine to see details."}</p>;
}