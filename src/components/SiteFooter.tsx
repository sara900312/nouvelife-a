import { useI18n } from "@/i18n/I18nContext";
import { Sparkles } from "lucide-react";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-32 border-t border-[oklch(1_0_0_/_0.06)] glass">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-5 w-5 text-gold" />
            <span className="text-lg font-semibold tracking-[0.25em] text-gradient-gold">
              {t("brand")}
            </span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
            {t("tagline")}
          </p>
        </div>
        <div className="text-sm space-y-2">
          <h4 className="text-gold mb-2 text-xs uppercase tracking-widest">AI</h4>
          <p className="text-muted-foreground">LUMI AI</p>
          <p className="text-muted-foreground">Skin Analyzer</p>
          <p className="text-muted-foreground">Hair Diagnosis</p>
        </div>
        <div className="text-sm space-y-2">
          <h4 className="text-gold mb-2 text-xs uppercase tracking-widest">Brand</h4>
          <p className="text-muted-foreground">Science</p>
          <p className="text-muted-foreground">Sustainability</p>
          <p className="text-muted-foreground">Contact</p>
        </div>
      </div>
      <div className="border-t border-[oklch(1_0_0_/_0.05)] py-5 text-center text-xs text-muted-foreground tracking-wider">
        {t("footer_rights")}
      </div>
    </footer>
  );
}