import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n/I18nContext";
import { Sparkles, Globe } from "lucide-react";

export function SiteHeader() {
  const { t, toggle, lang } = useI18n();

  const links = [
    { to: "/", label: t("nav_home") },
    { to: "/skin", label: t("nav_skin") },
    { to: "/hair", label: t("nav_hair") },
    { to: "/routine", label: t("nav_routine") },
    { to: "/shop", label: t("nav_shop") },
    { to: "/blog", label: t("nav_blog") },
  ] as const;

  return (
    <header className="sticky top-0 z-50 glass border-b border-[oklch(1_0_0_/_0.06)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <Sparkles className="h-5 w-5 text-gold transition-transform group-hover:rotate-12" />
          <span className="text-xl font-semibold tracking-[0.25em] text-gradient-gold">
            {t("brand")}
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-foreground/75 hover:text-gold transition-colors"
              activeProps={{ className: "text-gold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={toggle}
          aria-label="Toggle language"
          className="glass-strong inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-wider hover:glow-gold transition-all"
        >
          <Globe className="h-3.5 w-3.5 text-gold" />
          <span className="font-semibold">{lang === "ar" ? "EN" : "ع"}</span>
        </button>
      </div>
    </header>
  );
}