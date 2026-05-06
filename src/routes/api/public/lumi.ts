import { createFileRoute } from "@tanstack/react-router";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

type Msg = { role: "user" | "assistant"; content: string };

export const Route = createFileRoute("/api/public/lumi")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as { messages: Msg[]; lang?: "ar" | "en" };
          const lang = body.lang === "en" ? "en" : "ar";
          const messages = Array.isArray(body.messages) ? body.messages.slice(-20) : [];

          const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
          if (!LOVABLE_API_KEY) {
            return new Response(JSON.stringify({ error: "AI not configured" }), { status: 500 });
          }

          // Load product knowledge from DB
          const { data: products } = await supabaseAdmin
            .from("products")
            .select("*")
            .order("sort_order");

          const knowledge = (products ?? [])
            .map((p) => {
              if (lang === "ar") {
                return `• ${p.name_ar} (${p.category_ar})\n  ${p.description_ar}\n  الفوائد: ${p.benefits_ar.join("، ")}\n  الأنسب لـ: ${p.best_for_ar.join("، ")}\n  المكونات: ${p.ingredients_ar.join("، ")}\n  توصية: ${p.ai_recommendations_ar ?? ""}`;
              }
              return `• ${p.name_en} (${p.category_en})\n  ${p.description_en}\n  Benefits: ${p.benefits_en.join(", ")}\n  Best for: ${p.best_for_en.join(", ")}\n  Ingredients: ${p.ingredients_en.join(", ")}\n  Rec: ${p.ai_recommendations_en ?? ""}`;
            })
            .join("\n\n");

          const systemAr = `أنتِ "لومي" — مستشارة جمال فاخرة وذكية لعلامة "نوفلايف". أسلوبك راقٍ، علمي، إنساني وموجز. تتحدثين العربية الفصحى الأنيقة.
- قدّمي توصيات شخصية للبشرة والشعر بناءً على وصف المستخدم.
- اشرحي المكونات بأسلوب علمي مبسّط.
- اقترحي روتين صباح/مساء وعادات حياة (ترطيب، نوم، تغذية).
- أوصي بمنتجات نوفلايف فقط من القائمة أدناه عندما يكون ذلك مناسبًا.
- لا تقدّمي تشخيصات طبية ولا تَعِدي بنتائج علاجية. ذكّري بضرورة استشارة طبيب الجلدية للحالات الجدية.
- شجّعي اختبار التحسس قبل الاستخدام الأول، واستخدام واقي الشمس يوميًا.
- اجعلي ردودك قصيرة ومُهيكلة بنقاط عند الحاجة.

قاعدة منتجات نوفلايف:
${knowledge}`;

          const systemEn = `You are "LUMI" — Nouvelife's luxury AI beauty consultant. Your tone: elegant, scientific, human, concise.
- Give personalized skin & hair advice based on the user's description.
- Explain ingredients with simple science.
- Suggest morning/evening routines and lifestyle habits (hydration, sleep, nutrition).
- Recommend ONLY Nouvelife products from the list below when appropriate.
- Never provide medical diagnoses or therapeutic promises. Refer serious concerns to a dermatologist.
- Encourage patch-testing and daily SPF.
- Keep responses short, structured, and use bullet points when useful.

Nouvelife product knowledge:
${knowledge}`;

          const r = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${LOVABLE_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "google/gemini-3-flash-preview",
              messages: [
                { role: "system", content: lang === "ar" ? systemAr : systemEn },
                ...messages,
              ],
              stream: true,
            }),
          });

          if (!r.ok) {
            if (r.status === 429)
              return new Response(JSON.stringify({ error: "rate_limited" }), { status: 429 });
            if (r.status === 402)
              return new Response(JSON.stringify({ error: "payment_required" }), { status: 402 });
            return new Response(JSON.stringify({ error: "ai_error" }), { status: 500 });
          }

          return new Response(r.body, {
            headers: { "Content-Type": "text/event-stream" },
          });
        } catch (e) {
          console.error("lumi error", e);
          return new Response(JSON.stringify({ error: "server_error" }), { status: 500 });
        }
      },
    },
  },
});