import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useI18n } from "@/i18n/I18nContext";
import { getProduct } from "@/server/products.functions";
import { ArrowLeft, Sparkles } from "lucide-react";

export const Route = createFileRoute("/shop/$slug")({
  loader: async ({ params }) => {
    const r = await getProduct({ data: { slug: params.slug } });
    if (!r.product) throw notFound();
    return r;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product?.name_en ?? "Product"} — NOUVELIFE` },
      { name: "description", content: loaderData?.product?.description_en ?? "" },
    ],
  }),
  component: ProductPage,
  errorComponent: () => <div className="p-12 text-center text-muted-foreground">Error.</div>,
  notFoundComponent: () => <div className="p-12 text-center text-muted-foreground">Product not found.</div>,
});

function ProductPage() {
  const { t, lang } = useI18n();
  const { product: p } = Route.useLoaderData() as any;

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-gold mb-8">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("back")}
      </Link>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="glass-strong rounded-3xl aspect-square grid-mesh bg-gradient-emerald opacity-90 glow-emerald" />
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">
            {lang === "ar" ? p.category_ar : p.category_en}
          </p>
          <h1 className="text-4xl md:text-5xl font-light text-gradient-emerald mb-5">
            {lang === "ar" ? p.name_ar : p.name_en}
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-8">
            {lang === "ar" ? p.description_ar : p.description_en}
          </p>

          <Section title={t("product_benefits")}>
            <ul className="grid sm:grid-cols-2 gap-2 text-sm">
              {(lang === "ar" ? p.benefits_ar : p.benefits_en).map((b: string) => (
                <li key={b} className="flex gap-2"><Sparkles className="h-3.5 w-3.5 text-gold mt-1 shrink-0" />{b}</li>
              ))}
            </ul>
          </Section>

          <Section title={t("product_best_for")}>
            <div className="flex flex-wrap gap-2">
              {(lang === "ar" ? p.best_for_ar : p.best_for_en).map((b: string) => (
                <span key={b} className="glass rounded-full px-3 py-1 text-xs">{b}</span>
              ))}
            </div>
          </Section>

          <Section title={t("product_ingredients")}>
            <ul className="grid sm:grid-cols-2 gap-1.5 text-sm text-foreground/85">
              {(lang === "ar" ? p.ingredients_ar : p.ingredients_en).map((i: string) => (
                <li key={i}>· {i}</li>
              ))}
            </ul>
          </Section>

          {(lang === "ar" ? p.ai_recommendations_ar : p.ai_recommendations_en) && (
            <div className="glass-strong rounded-2xl p-5 mt-6">
              <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">{t("product_ai_rec")}</p>
              <p className="text-sm text-foreground/90">
                {lang === "ar" ? p.ai_recommendations_ar : p.ai_recommendations_en}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3">{title}</h3>
      {children}
    </div>
  );
}