import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n/I18nContext";
import { listProducts } from "@/server/products.functions";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "Shop — NOUVELIFE" },
      { name: "description", content: "The Nouvelife luxury collection." },
    ],
  }),
  loader: () => listProducts(),
  component: ShopPage,
  errorComponent: () => <div className="p-12 text-center text-muted-foreground">Error loading products.</div>,
  notFoundComponent: () => <div className="p-12 text-center text-muted-foreground">Not found.</div>,
});

function ShopPage() {
  const { t, lang } = useI18n();
  const { products } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">Collection</p>
        <h1 className="text-4xl md:text-6xl font-light text-gradient-emerald mb-3">{t("shop_title")}</h1>
        <p className="text-muted-foreground">{t("shop_sub")}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p: any) => (
          <Link
            key={p.id}
            to="/shop/$slug"
            params={{ slug: p.slug }}
            className="glass-strong rounded-3xl p-6 hover:glow-emerald transition-all group"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3">
              {lang === "ar" ? p.category_ar : p.category_en}
            </p>
            <h3 className="text-2xl font-light mb-3 group-hover:text-gradient-gold transition-all">
              {lang === "ar" ? p.name_ar : p.name_en}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
              {lang === "ar" ? p.description_ar : p.description_en}
            </p>
            <div className="h-32 rounded-2xl bg-gradient-emerald opacity-70 grid-mesh mb-4" />
            <span className="text-xs text-gold inline-flex items-center gap-1">
              {lang === "ar" ? "اكتشفي" : "Discover"} <ArrowRight className="h-3 w-3 rtl:rotate-180" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}