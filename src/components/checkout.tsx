import { useMemo, useState } from "react";
import { BRAND, track } from "@/lib/funnel";
import type { Derived } from "@/lib/funnel";
import { CTA, Screen, useCountdown } from "@/components/bits";
import { IMG } from "@/lib/images";

const logo = IMG.logo;

// ⚠️ CNPJ real da operação — conferir antes de veicular
const CNPJ = "31.536.889/0001-50";

interface Kit {
  id: string;
  name: string;
  units: number;
  from: string;
  price: number;
  priceLabel: string;
  installments: string;
  perUnit: string;
  url: string;
  popular?: boolean;
}

const KITS: Kit[] = [
  {
    id: "5",
    name: "Kit 5 Mudas · Iniciante",
    units: 5,
    from: "R$ 299,90",
    price: 29.9,
    priceLabel: "R$ 29,90",
    installments: "5x de R$ 5,98",
    perUnit: "R$ 5,98/muda",
    url: "https://comprasprotegidas.com.br/pbWXuwlK",
  },
  {
    id: "10",
    name: "Kit 10 Mudas · Mix Especial",
    units: 10,
    from: "R$ 499,90",
    price: 49.9,
    priceLabel: "R$ 49,90",
    installments: "5x de R$ 9,98",
    perUnit: "R$ 4,99/muda",
    url: "https://comprasprotegidas.com.br/BdYRIgQu",
    popular: true,
  },
  {
    id: "20",
    name: "Kit 20 Mudas · Estufa Completa",
    units: 20,
    from: "R$ 899,90",
    price: 89.9,
    priceLabel: "R$ 89,90",
    installments: "5x de R$ 17,98",
    perUnit: "R$ 4,50/muda",
    url: "https://comprasprotegidas.com.br/GTaMVsgk",
  },
];

export default function Checkout({ d }: { d: Derived }) {
  const firstName = d.name ? d.name.split(" ")[0] : "";
  const [minutes, seconds] = useCountdown(9);
  const stockTotal = 37;
  const [stockLeft, setStockLeft] = useState(29);
  const kitsRef = useMemo(() => ({ current: null as HTMLElement | null }), []);

  const buy = (k: Kit) => {
    track("purchase_click", { kit: k.id, value: k.price });
    window.open(k.url, "_blank", "noopener");
  };

  const scrollToKits = () =>
    kitsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <Screen className="pb-32">
      {/* ── Header CTA ─────────────────────────────────────────────────── */}
      <div className="sticky top-0 z-30 -mx-4 border-b border-ink/10 bg-cream/95 px-4 py-2.5 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-ink">
            🔥 Condição especial Black Friday
          </p>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-terra/10 px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums text-terra">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
            <button
              onClick={scrollToKits}
              className="rounded-lg bg-ink px-2.5 py-1 text-[11px] font-bold text-cream active:scale-95"
            >
              Ver kits
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-md">
        {/* ── J1 · Hero + Oferta ───────────────────────────────────────── */}
        <section className="mt-4 text-center">
          <span className="inline-block rounded-full bg-terra px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-cream">
            Oferta Black Friday · 90% OFF
          </span>
          <div className="mx-auto mt-4 overflow-hidden rounded-2xl border border-ink/10 shadow-card">
            <img src={IMG.kitHero} alt="Kit de mudas de orquídeas" fetchPriority="high" decoding="async" className="w-full object-cover" />
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink">
            {firstName ? `${firstName}, seu` : "Seu"} Kit Black Friday está pronto!
          </h1>
          <p className="mt-2 text-[13.5px] text-ink/60">
            Mix pensado para {d.homeLabel} · {d.speciesLabel}
          </p>
          <div className="mx-auto mt-4 max-w-xs rounded-xl border border-ink/10 bg-white p-4 text-left shadow-card">
            {[
              ["Sua coleção", d.collectionLabel, "Mudas selecionadas"],
              ["Floração", "1x ao ano", "3–4x ao ano com o guia"],
              ["Cuidado", "por tentativa e erro", "passo a passo no guia"],
            ].map(([label, from, to]) => (
              <div key={label} className="flex items-center justify-between border-b border-dashed border-ink/10 py-2 text-[12.5px] last:border-0 last:pb-0 first:pt-0">
                <span className="font-semibold text-ink">{label}</span>
                <span className="flex items-center gap-1.5">
                  <span className="text-ink/40 line-through">{from}</span>
                  <span aria-hidden>→</span>
                  <span className="font-bold text-leaf">{to}</span>
                </span>
              </div>
            ))}
          </div>
          <ul className="mx-auto mt-4 max-w-xs space-y-1.5 text-left text-[13px] text-ink/75">
            {[
              "Mudas pré-adultas acostumadas ao clima brasileiro",
              "Raízes ativas e substrato profissional inclusos",
              "Guia digital de cultivo (0 ao primeiro caule floral)",
              "Garantia de chegada viva ou reembolso",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span aria-hidden>✅</span> {t}
              </li>
            ))}
          </ul>
          <CTA onClick={scrollToKits} className="mt-5">
            Quero meu kit com 90% OFF
          </CTA>
          <p className="mt-2 text-[11px] text-ink/45">
            Pagamento seguro · Parcele em até 5x · Envio em 24h úteis
          </p>
        </section>

        {/* ── J2 · O que chega no kit ──────────────────────────────────── */}
        <section className="mt-12">
          <h2 className="text-center font-display text-2xl font-semibold text-ink">
            O que chega na sua casa
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { icon: "🌸", t: "Mudas pré-adultas", d: "Forte e prontas para se desenvolverem na sua casa" },
              { icon: "🪴", t: "Substrato profissional", d: "Casca e carvão na medida certa" },
              { icon: "📖", t: "Guia digital", d: "Rega, luz e adubação sem erro" },
              { icon: "🎁", t: "Brinde surpresa", d: "Uma muda a mais nos kits 10 e 20" },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl border border-ink/10 bg-white p-3.5 shadow-card">
                <span className="text-xl" aria-hidden>{c.icon}</span>
                <p className="mt-1.5 text-[13px] font-bold text-ink">{c.t}</p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-ink/55">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── J3 · Guia digital ────────────────────────────────────────── */}
        <section className="mt-12 rounded-2xl border border-leaf/25 bg-leaf/10 p-5">
          <span className="rounded-full bg-leaf px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cream">
            Bônus incluso
          </span>
          <h2 className="mt-2 font-display text-xl font-semibold text-ink">
            Guia Digital do Zero à Primeira Floração
          </h2>
          <p className="mt-1 text-[12.5px] text-ink/60">
            O mesmo guia que acompanha cada kit — em formato digital para consultar no celular.
          </p>
          <ul className="mt-3 space-y-1.5 text-[12.5px] text-ink/75">
            {[
              "Como regar sem apodrecer as raízes",
              "Quantidade de luz por espécie (sem equívocos)",
              "Adubação: o que usar e quando",
              "O que fazer quando a muda chega em casa",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span aria-hidden>📌</span> {t}
              </li>
            ))}
          </ul>
        </section>

        {/* ── J4 · Prova social ────────────────────────────────────────── */}
        <section className="mt-12 text-center">
          <p className="font-display text-4xl font-semibold text-leaf">180 mil+</p>
          <p className="mt-1 text-[13px] font-semibold text-ink">mudas enviadas para todo o Brasil</p>
          <p className="mx-auto mt-2 max-w-xs text-[11.5px] text-ink/50">
            Loja verificada · 180 mil+ mudas enviadas com garantia de chegada viva
          </p>
        </section>

        {/* ── J5 · Avaliações ──────────────────────────────────────────── */}
        <section className="mt-10">
          <h2 className="text-center font-display text-2xl font-semibold text-ink">
            Quem já recebeu, recomenda
          </h2>
          <div className="mt-4 space-y-3">
            {[
              { name: "Marlene T.", city: "Curitiba · PR", text: "Chegou em 4 dias, bem embalada. A muda já está com broto novo!" },
              { name: "Dona Ruth", city: "Belo Horizonte · MG", text: "Comprei o kit 10 para presentear minha filha. As plantas são lindas e o guia explica tudo." },
              { name: "Seu Antônio", city: "Fortaleza · CE", text: "Nunca consegui manter orquídea viva. Com o guia, a minha já deu primeira florada." },
              { name: "Cláudia M.", city: "Campinas · SP", text: "Atendimento no WhatsApp responde rápido. Recomendo o kit 20 para quem quer começar coleção." },
            ].map((r) => (
              <figure key={r.name} className="rounded-2xl border border-ink/10 bg-white p-4 shadow-card">
                <div className="flex items-center justify-between">
                  <figcaption className="text-[12.5px] font-bold text-ink">
                    {r.name} <span className="font-normal text-ink/45">· {r.city}</span>
                  </figcaption>
                  <span className="text-[13px] tracking-tight text-amber" aria-label="5 estrelas">★★★★★</span>
                </div>
                <blockquote className="mt-1.5 text-[12.5px] leading-relaxed text-ink/70">
                  “{r.text}”
                </blockquote>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-center text-[11px] text-ink/45">
            4.9/5 · baseado em 31 mil+ avaliações verificadas
          </p>
        </section>

        {/* ── J6 · Kits ────────────────────────────────────────────────── */}
        <section ref={(el) => { kitsRef.current = el; }} className="mt-12 scroll-mt-24">
          <h2 className="text-center font-display text-2xl font-semibold text-ink">
            Escolha o tamanho do seu kit
          </h2>
          <p className="mt-1 text-center text-[12px] text-ink/50">
            Preço por muda cai conforme o kit aumenta
          </p>
          <div className="mt-5 space-y-4">
            {KITS.map((k) => (
              <div
                key={k.id}
                className={`relative rounded-2xl border-2 bg-white p-5 shadow-card transition-transform ${
                  k.popular ? "border-terra" : "border-ink/10"
                }`}
              >
                {k.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-terra px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cream">
                    Mais vendido
                  </span>
                )}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{k.name}</h3>
                    <p className="mt-0.5 text-[11.5px] text-ink/50">
                      sai a <strong className="text-ink">{k.perUnit}</strong>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11.5px] text-ink/40 line-through">{k.from}</p>
                    <p className="font-display text-2xl font-semibold text-ink">{k.priceLabel}</p>
                    <p className="text-[10.5px] text-ink/50">{k.installments}</p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1 text-[12px] text-ink/70">
                  <li className="flex gap-2"><span aria-hidden>✅</span> {k.units} mudas pré-adultas selecionadas</li>
                  <li className="flex gap-2"><span aria-hidden>✅</span> Substrato profissional incluso</li>
                  <li className="flex gap-2"><span aria-hidden>✅</span> Guia digital de cultivo</li>
                  <li className="flex gap-2"><span aria-hidden>✅</span> Garantia de chegada viva</li>
                </ul>
                <CTA onClick={() => buy(k)} className="mt-4">
                  Garantir meu kit
                </CTA>
              </div>
            ))}
          </div>
        </section>

        {/* ── J7 · Garantia ────────────────────────────────────────────── */}
        <section className="mt-12 rounded-2xl border border-ink/10 bg-white p-5 text-center shadow-card">
          <span className="text-3xl" aria-hidden>🛡️</span>
          <h2 className="mt-1 font-display text-xl font-semibold text-ink">
            Garantia de Chegada Viva
          </h2>
          <p className="mx-auto mt-1 max-w-xs text-[12.5px] text-ink/60">
            Se qualquer muda chegar danificada, a gente repõe ou devolve seu dinheiro. Simples assim.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-ink/70">
            {[
              { icon: "📦", t: "Reembolso total" },
              { icon: "🔄", t: "Reposição grátis" },
              { icon: "💬", t: "Suporte no WhatsApp" },
            ].map((b) => (
              <div key={b.t} className="rounded-xl bg-cream px-2 py-3">
                <span className="text-lg" aria-hidden>{b.icon}</span>
                <p className="mt-1 font-semibold leading-tight">{b.t}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── J9 · Comunidade ──────────────────────────────────────────── */}
        <section className="mt-12 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/40">
            Você não cultiva sozinha
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-ink">
            Mais de 180 mil orquidófilos na comunidade
          </p>
          <p className="mx-auto mt-2 max-w-xs text-[12px] text-ink/55">
            Todo cliente entra no grupo exclusivo de dúvidas, troca de mudas e fotos das florações.
          </p>
          <CTA onClick={scrollToKits} className="mt-4">
            Quero fazer parte
          </CTA>
        </section>

        {/* ── J10 · FAQ ──────────────────────────────────────────────── */}
        <section className="mt-12">
          <h2 className="text-center font-display text-2xl font-semibold text-ink">
            Perguntas frequentes
          </h2>
          <div className="mt-4 space-y-2.5">
            {[
              {
                q: "As orquídeas chegam floridas?",
                a: "Não — e isso é proposital. Enviamos mudas pré-adultas fortes e aclimatadas. Plantas forçadas a florir no viveiro chegam enfraquecidas e morrem fácil. Com o guia, as suas florescem naturalmente em 12 a 24 meses, e voltam a florar todos os anos.",
              },
              {
                q: "Quanto tempo até a primeira floração?",
                a: "Em geral entre 12 e 24 meses, dependendo da espécie e dos cuidados. O guia explica como acelerar o processo de forma saudável, sem forçar a planta.",
              },
              {
                q: "Nunca cuidei de orquídeas. Consigo?",
                a: "Sim — a maioria dos nossos clientes é iniciante. O guia digital começa do zero (rega, luz, substrato) e o suporte no WhatsApp tira dúvidas durante todo o processo.",
              },
              {
                q: "Qual o prazo de entrega?",
                a: "Postamos em até 24h úteis após a confirmação. O prazo varia por região, em média de 3 a 10 dias úteis, com código de rastreio.",
              },
              {
                q: "Como funciona o pagamento?",
                a: "Pagamento 100% seguro, com Pix ou cartão em até 5x. A confirmação é automática e você recebe o rastreio por e-mail e WhatsApp.",
              },
            ].map((f) => (
              <details key={f.q} className="rounded-xl border border-ink/10 bg-white px-4 py-3 shadow-card">
                <summary className="cursor-pointer list-none text-[13px] font-bold text-ink">
                  {f.q}
                </summary>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink/65">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── J11 · CTA final ────────────────────────────────────────── */}
        <section className="mt-12 rounded-2xl bg-ink p-6 text-center text-cream">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/60">
            Última chamada
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold">
            Seu kit com 90% OFF expira em{" "}
            <span className="tabular-nums text-terra">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </h2>
          <CTA onClick={scrollToKits} className="mt-4">
            Garantir meu kit agora
          </CTA>
        </section>

        {/* ── J12 · Footer ───────────────────────────────────────────── */}
        <footer className="mt-10 border-t border-ink/10 pb-6 pt-5 text-center text-[10.5px] leading-relaxed text-ink/40">
          <img src={logo} alt={BRAND} loading="lazy" decoding="async" className="mx-auto h-10 w-auto opacity-70" />
          <p className="mt-2 font-semibold text-ink/55">{BRAND} · CNPJ {CNPJ}</p>
          <p className="mx-auto mt-2 max-w-xs">
            Resultados podem variar de acordo com espécie, clima e cuidados. Este produto não substitui orientação de um profissional do agronegócio.
          </p>
          <p className="mt-2">
            <span className="underline">Termos de Serviço</span> ·{" "}
            <span className="underline">Política de Privacidade</span> ·{" "}
            <span className="underline">Política de Trocas</span>
          </p>
          <p className="mt-2">© {new Date().getFullYear()} {BRAND}. Todos os direitos reservados.</p>
        </footer>
      </div>

      {/* ── Sticky bottom bar ──────────────────────────────────────────── */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream/97 px-4 py-2.5 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold text-ink">Kit 10 Mudas · R$ 49,90</p>
            <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-terra transition-all"
                style={{ width: `${(stockLeft / stockTotal) * 100}%` }}
              />
            </div>
            <p className="mt-0.5 text-[9.5px] text-ink/50">Restam {stockLeft} kits neste lote</p>
          </div>
          <button
            onClick={scrollToKits}
            className="rounded-xl bg-ink px-4 py-2.5 text-[12px] font-bold text-cream shadow-btn transition-transform active:scale-95"
          >
            Ver oferta →
          </button>
        </div>
      </div>
    </Screen>
  );
}
