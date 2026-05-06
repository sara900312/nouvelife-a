import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n/I18nContext";
import { LumiChat } from "@/components/LumiChat";
import heroImg from "@/assets/hero-products.jpg";
import { Droplets, Sun, ScanFace, Wind, Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOUVELIFE — Luxury AI Beauty Laboratory" },
      { name: "description", content: "Futuristic AI skincare & haircare. Meet LUMI AI." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { t, lang } = useI18n();

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pt-12 pb-24">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          {/* LEFT — Product showcase */}
          <div className="lg:col-span-4 relative">
            <div className="relative animate-float">
              <div className="absolute -inset-6 bg-gradient-emerald opacity-30 blur-3xl rounded-full" />
              <img
                src={heroImg}
                alt="Nouvelife luxury collection"
                width={1536}
                height={1024}
                className="relative rounded-3xl ring-1 ring-[oklch(0.82_0.13_88_/_0.25)] shadow-[var(--shadow-elegant)]"
              />
              <div className="absolute -top-3 start-4 glass-strong rounded-full px-3 py-1 text-[10px] tracking-[0.3em] text-gold">
                NOUVELIFE
              </div>
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.4em] text-muted-foreground text-center">
              10 {lang === "ar" ? "منتجات فاخرة" : "Luxury Products"}
            </p>
          </div>

          {/* CENTER — Title + LUMI AI */}
          <div className="lg:col-span-5 text-center">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs tracking-[0.3em] text-gold mb-6">
              <Sparkles className="h-3 w-3" />
              {t("hero_eyebrow")}
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.05] mb-5">
              <span className="text-gradient-emerald">{t("hero_title")}</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
              {t("hero_sub")}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              <Link
                to="/skin"
                className="bg-gradient-gold text-accent-foreground rounded-full px-7 py-3 text-sm font-semibold hover:glow-gold transition-all inline-flex items-center gap-2"
              >
                {t("cta_analyze_skin")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                to="/lumi"
                className="glass-strong rounded-full px-7 py-3 text-sm font-semibold hover:glow-emerald transition-all inline-flex items-center gap-2"
              >
                <Sparkles className="h-4 w-4 text-gold" />
                {t("cta_chat_lumi")}
              </Link>
            </div>
            <div className="hidden lg:block">
              <LumiChat compact />
            </div>
          </div>

          {/* RIGHT — Floating stat cards */}
          <div className="lg:col-span-3 space-y-4">
            <StatCard icon={<ScanFace className="h-5 w-5" />} label={t("skin_score")} value="94" suffix="/100" />
            <StatCard icon={<Droplets className="h-5 w-5" />} label={t("hydration")} value="78" suffix="%" />
            <StatCard icon={<Sun className="h-5 w-5" />} label={t("uv_tip")} value={lang === "ar" ? "SPF 50+" : "SPF 50+"} />
            <StatCard icon={<Wind className="h-5 w-5" />} label={t("hair_health")} value="86" suffix="/100" />
          </div>
        </div>
      </section>

      {/* Mobile chat */}
      <section className="lg:hidden mx-auto max-w-3xl px-6 pb-16">
        <LumiChat compact />
      </section>

      {/* Featured collection strip */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-2">{lang === "ar" ? "المختارة" : "Selection"}</p>
            <h2 className="text-3xl md:text-4xl font-light text-gradient-emerald">{t("shop_title")}</h2>
          </div>
          <Link to="/shop" className="text-sm text-gold hover:underline inline-flex items-center gap-1">
            {lang === "ar" ? "الكل" : "View all"} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {[
            { ar: "غسول التفتيح", en: "Lightening Cleanser", cat: lang === "ar" ? "العناية بالبشرة" : "Skincare", slug: "lightening-cleanser" },
            { ar: "سيروم فيتامين C", en: "Lightening C Serum", cat: lang === "ar" ? "العناية بالبشرة" : "Skincare", slug: "lightening-c-serum" },
            { ar: "كريم الحماية من الشمس", en: "Sun Protection Cream", cat: lang === "ar" ? "العناية بالبشرة" : "Skincare", slug: "sun-protection-cream" },
          ].map((p) => (
            <Link
              key={p.slug}
              to="/shop/$slug"
              params={{ slug: p.slug }}
              className="glass-strong rounded-3xl p-6 hover:glow-emerald transition-all group"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3">{p.cat}</p>
              <h3 className="text-2xl font-light mb-4 group-hover:text-gradient-gold transition-all">
                {lang === "ar" ? p.ar : p.en}
              </h3>
              <div className="h-32 rounded-2xl bg-gradient-emerald opacity-70 grid-mesh" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  suffix,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div className="glass-strong rounded-2xl p-5 hover:glow-emerald transition-all">
      <div className="flex items-center gap-2 text-gold mb-2">
        {icon}
        <p className="text-xs uppercase tracking-[0.25em]">{label}</p>
      </div>
      <p className="text-3xl font-light">
        <span className="text-gradient-gold">{value}</span>
        {suffix && <span className="text-base text-muted-foreground ms-1">{suffix}</span>}
      </p>
    </div>
  );
}