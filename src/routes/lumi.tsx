import { createFileRoute } from "@tanstack/react-router";
import { LumiChat } from "@/components/LumiChat";
import { useI18n } from "@/i18n/I18nContext";

export const Route = createFileRoute("/lumi")({
  head: () => ({
    meta: [
      { title: "LUMI AI — NOUVELIFE" },
      { name: "description", content: "Chat with LUMI, your AI beauty consultant." },
    ],
  }),
  component: () => {
    const { lang } = useI18n();
    return (
      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gold mb-3">AI · Consultant</p>
          <h1 className="text-4xl md:text-6xl font-light text-gradient-emerald mb-3">LUMI AI</h1>
          <p className="text-muted-foreground">
            {lang === "ar"
              ? "استشارتك الفاخرة في الجمال — متاحة الآن."
              : "Your luxury beauty consultation — always available."}
          </p>
        </div>
        <LumiChat />
      </div>
    );
  },
});