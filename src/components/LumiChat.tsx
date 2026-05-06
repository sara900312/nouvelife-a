import { useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { Send, Sparkles, Bot, User } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

export function LumiChat({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useI18n();
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: t("ai_intro") },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    const userMsg: Msg = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const resp = await fetch("/api/public/lumi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.filter((m, i) => !(i === 0 && m.role === "assistant")),
          lang,
        }),
      });

      if (!resp.ok || !resp.body) {
        const err =
          resp.status === 429
            ? lang === "ar"
              ? "الطلبات كثيرة، حاولي بعد قليل."
              : "Too many requests, please try again shortly."
            : resp.status === 402
              ? lang === "ar"
                ? "تم استنفاد رصيد الذكاء الاصطناعي."
                : "AI credits exhausted."
              : lang === "ar"
                ? "حدث خطأ، حاولي مجددًا."
                : "Something went wrong, please try again.";
        setMessages((m) => [...m, { role: "assistant", content: err }]);
        return;
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let acc = "";
      setMessages((m) => [...m, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        let idx: number;
        while ((idx = buf.indexOf("\n")) !== -1) {
          let line = buf.slice(0, idx);
          buf = buf.slice(idx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const json = line.slice(6).trim();
          if (json === "[DONE]") break;
          try {
            const p = JSON.parse(json);
            const delta = p?.choices?.[0]?.delta?.content as string | undefined;
            if (delta) {
              acc += delta;
              setMessages((m) => {
                const copy = [...m];
                copy[copy.length - 1] = { role: "assistant", content: acc };
                return copy;
              });
              queueMicrotask(() => {
                scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
              });
            }
          } catch {
            buf = line + "\n" + buf;
            break;
          }
        }
      }
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: lang === "ar" ? "تعذّر الاتصال." : "Connection failed." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`glass-strong rounded-3xl p-6 flex flex-col ${compact ? "h-[480px]" : "h-[640px]"} relative overflow-hidden`}>
      <div className="absolute inset-0 grid-mesh opacity-30 pointer-events-none" />
      <div className="relative flex items-center gap-3 pb-4 border-b border-[oklch(1_0_0_/_0.08)]">
        <div className="relative">
          <div className="h-10 w-10 rounded-full bg-gradient-emerald flex items-center justify-center glow-emerald">
            <Sparkles className="h-5 w-5 text-foreground" />
          </div>
          <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full bg-gold animate-pulse-glow" />
        </div>
        <div>
          <p className="text-sm tracking-[0.3em] text-gold">LUMI AI</p>
          <p className="text-xs text-muted-foreground">{t("ai_assistant")}</p>
        </div>
      </div>

      <div ref={scrollRef} className="relative flex-1 overflow-y-auto py-4 space-y-4 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role === "assistant" && (
              <Bot className="h-5 w-5 text-emerald shrink-0 mt-1" />
            )}
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-gradient-emerald text-foreground"
                  : "glass text-foreground/90"
              }`}
            >
              {m.content || (loading ? "…" : "")}
            </div>
            {m.role === "user" && <User className="h-5 w-5 text-gold shrink-0 mt-1" />}
          </div>
        ))}
        {loading && messages[messages.length - 1]?.role === "user" && (
          <p className="text-xs text-muted-foreground italic">{t("thinking")}</p>
        )}
      </div>

      <form
        className="relative flex items-center gap-2 pt-3 border-t border-[oklch(1_0_0_/_0.08)]"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("ai_placeholder")}
          className="flex-1 bg-transparent rounded-xl px-4 py-3 text-sm outline-none border border-[oklch(1_0_0_/_0.08)] focus:border-[oklch(0.82_0.13_88_/_0.5)] transition-colors"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-gradient-gold text-accent-foreground rounded-xl px-5 py-3 text-sm font-medium hover:glow-gold disabled:opacity-50 transition-all flex items-center gap-2"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">{t("ai_send")}</span>
        </button>
      </form>
    </div>
  );
}