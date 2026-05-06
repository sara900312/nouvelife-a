import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/i18n/I18nContext";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Beauty Journal — NOUVELIFE" },
      { name: "description", content: "AI-powered skincare and haircare insights." },
    ],
  }),
  component: BlogPage,
});

const posts = [
  { ar: "علم فيتامين C: لماذا يُشرق البشرة؟", en: "The Science of Vitamin C", cat: { ar: "مكونات", en: "Ingredients" } },
  { ar: "دليل الحماية من الشمس الفاخر", en: "The Luxury Guide to SPF", cat: { ar: "العناية اليومية", en: "Daily Care" } },
  { ar: "كيف يُصلح البروتين شعركِ التالف", en: "How Protein Restores Damaged Hair", cat: { ar: "العناية بالشعر", en: "Haircare" } },
  { ar: "الترطيب من الداخل: ماء، نوم، تغذية", en: "Hydration From Within", cat: { ar: "العافية", en: "Wellness" } },
  { ar: "روتين الليل المثالي", en: "The Perfect Night Ritual", cat: { ar: "الروتين", en: "Routine" } },
  { ar: "البشرة الحساسة: قواعد ذهبية", en: "Sensitive Skin: Golden Rules", cat: { ar: "البشرة", en: "Skin" } },
];

function BlogPage() {
  const { t, lang } = useI18n();
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">Journal</p>
        <h1 className="text-4xl md:text-6xl font-light text-gradient-emerald mb-3">{t("blog_title")}</h1>
        <p className="text-muted-foreground">{t("blog_sub")}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <article key={i} className="glass-strong rounded-3xl p-6 hover:glow-emerald transition-all">
            <div className="h-40 rounded-2xl bg-gradient-emerald grid-mesh mb-4 opacity-80" />
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
              {lang === "ar" ? p.cat.ar : p.cat.en}
            </p>
            <h3 className="text-xl font-light text-gradient-gold">
              {lang === "ar" ? p.ar : p.en}
            </h3>
          </article>
        ))}
      </div>
    </div>
  );
}