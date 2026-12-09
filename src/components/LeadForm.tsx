"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";
import { Loader2, CheckCircle2, ShieldCheck, ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import Link from "next/link";
import { z } from "zod";
import { leadSchema, type Attribution } from "@/lib/lead-schema";
import { SEGMENTOS, FATURAMENTO_FAIXAS } from "@/lib/content";
import { trackContact, trackEtapa, trackLead } from "@/lib/pixel";
import { SITE, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/cn";

type FormValues = z.input<typeof leadSchema>;

// Campos brancos com a pergunta dentro (padrão V4); o rótulo continua existindo para leitor de tela.
const inputCls =
  "min-h-14 w-full rounded-md border border-[#d3d9e6] bg-white px-4 py-3 text-[1.02rem] text-night placeholder:text-[#6b7390] outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/25";
const labelCls = "sr-only";
const errCls = "mt-1 text-xs font-medium text-[#c8261d]";

function maskPhone(v: string): string {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10)
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7, 11)}`;
}

/** `etapas`: versão da página de anúncio, em 3 passos (ramo e faturamento com um toque, depois o
 *  contato). Primeiro as perguntas fáceis que qualificam; num caso publicado pela CXL isso deu +20% de
 *  conversão (docs/LANDING-ANUNCIO.md). `segmentoInicial` vem da versão por ramo e pula o 1º passo. */
export function LeadForm({
  etapas = false,
  segmentoInicial,
}: { etapas?: boolean; segmentoInicial?: (typeof SEGMENTOS)[number] } = {}) {
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: { consentimentoLGPD: false, segmento: segmentoInicial },
    mode: "onTouched",
  });

  // Depois do envio guarda nome e empresa para a mensagem pronta do "Falar agora no WhatsApp".
  const [done, setDone] = useState<{ nome: string; empresa: string } | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const renderedAt = useRef<number>(0);
  const attribution = useRef<Attribution>({});
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [etapa, setEtapa] = useState(segmentoInicial ? 2 : 1);
  const irPara = (n: number) => {
    setEtapa(n);
    trackEtapa(n);
  };

  useEffect(() => {
    renderedAt.current = Date.now();
    const p = new URLSearchParams(window.location.search);
    const get = (k: string) => p.get(k) ?? undefined;
    const cookie = (n: string) =>
      document.cookie
        .split("; ")
        .find((c) => c.startsWith(`${n}=`))
        ?.split("=")[1];
    attribution.current = {
      utm_source: get("utm_source"),
      utm_medium: get("utm_medium"),
      utm_campaign: get("utm_campaign"),
      utm_term: get("utm_term"),
      utm_content: get("utm_content"),
      gclid: get("gclid"),
      fbclid: get("fbclid"),
      fbp: cookie("_fbp"),
      fbc: cookie("_fbc"),
      referrer: document.referrer || undefined,
      landingPath: window.location.pathname,
    };
  }, []);

  const onSubmit = async (data: FormValues) => {
    setFormError(null);
    if (siteKey && !token) {
      setFormError("Confirme que você não é um robô.");
      return;
    }
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...data,
          _gotcha: "",
          _ts: renderedAt.current,
          turnstileToken: token,
          attribution: attribution.current,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        error?: string;
        fields?: Record<string, string>;
      };

      if (res.ok && json.ok) {
        trackLead(json.id ?? "lead", data.segmento, data.faturamento, {
          email: data.emailCorporativo,
          whatsapp: data.whatsapp,
          nome: data.nomeCompleto,
        });
        setDone({ nome: data.nomeCompleto.split(" ")[0], empresa: data.empresa });
        return;
      }
      if (res.status === 422 && json.fields) {
        for (const [key, message] of Object.entries(json.fields)) {
          setError(key as keyof FormValues, { message });
        }
        return;
      }
      if (res.status === 429) {
        setFormError("Muitas tentativas. Tente novamente em alguns minutos.");
        return;
      }
      setFormError("Não foi possível enviar agora. Tente novamente.");
    } catch {
      setFormError("Falha de conexão. Verifique sua internet e tente de novo.");
    }
  };

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center px-2 py-14 text-center">
        <CheckCircle2 className="h-14 w-14 text-[#1a9e55]" aria-hidden="true" />
        <h3 className="mt-5 display text-3xl text-night">
          Recebemos seu pedido!
        </h3>
        <p className="mt-3 max-w-sm text-[#4a5270]">
          Um especialista vai analisar seu cenário e te chamar no WhatsApp {SITE.prazoResposta}.
        </p>
        {/* Lead quente não espera: quem quiser já abre a conversa com o pedido identificado. */}
        <a
          href={whatsappHref(
            `Oi! Sou ${done.nome}, da ${done.empresa}. Acabei de pedir o diagnóstico gratuito pelo site da Lone.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackContact}
          className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-md bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:bg-[#1eb957]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Falar agora no WhatsApp
        </a>
      </div>
    );
  }

  // Pedaços do formulário, usados pelas duas versões (página inicial e página de anúncio).
  // Honeypot — invisível para humanos
  const honeypot = (
    <div className="absolute left-[-9999px]" aria-hidden="true">
      <label>
        Não preencha
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          name="website"
        />
      </label>
    </div>
  );
  const campoNome = (
    <div>
      <label htmlFor="nomeCompleto" className={labelCls}>
        Nome completo *
      </label>
      <input
        id="nomeCompleto"
        autoComplete="name"
        placeholder="Qual é o seu nome e sobrenome?"
        className={cn(inputCls, errors.nomeCompleto && "border-[#c8261d]")}
        {...register("nomeCompleto")}
      />
      {errors.nomeCompleto && (
        <p className={errCls}>{errors.nomeCompleto.message}</p>
      )}
    </div>
  );
  const camposWhatsEmpresa = (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      <div>
        <label htmlFor="whatsapp" className={labelCls}>
          WhatsApp *
        </label>
        <input
          id="whatsapp"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="Seu WhatsApp com DDD"
          className={cn(inputCls, errors.whatsapp && "border-[#c8261d]")}
          {...register("whatsapp", {
            onChange: (e) => {
              e.target.value = maskPhone(e.target.value);
            },
          })}
        />
        {errors.whatsapp && (
          <p className={errCls}>{errors.whatsapp.message}</p>
        )}
      </div>
      <div>
        <label htmlFor="empresa" className={labelCls}>
          Empresa *
        </label>
        <input
          id="empresa"
          autoComplete="organization"
          placeholder="Nome da sua empresa"
          className={cn(inputCls, errors.empresa && "border-[#c8261d]")}
          {...register("empresa")}
        />
        {errors.empresa && <p className={errCls}>{errors.empresa.message}</p>}
      </div>
    </div>
  );
  const campoEmail = (
    <div>
      <label htmlFor="emailCorporativo" className={labelCls}>
        E-mail *
      </label>
      <input
        id="emailCorporativo"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="Qual o seu melhor e-mail?"
        className={cn(inputCls, errors.emailCorporativo && "border-[#c8261d]")}
        {...register("emailCorporativo")}
      />
      {errors.emailCorporativo && (
        <p className={errCls}>{errors.emailCorporativo.message}</p>
      )}
    </div>
  );
  const campoDesafio = (
    <div>
      <label htmlFor="maiorDesafio" className={labelCls}>
        Qual é o seu maior desafio hoje? (opcional)
      </label>
      <textarea
        id="maiorDesafio"
        rows={2}
        placeholder="Seu maior desafio hoje (opcional)"
        className={cn(inputCls, "resize-none", errors.maiorDesafio && "border-[#c8261d]")}
        {...register("maiorDesafio")}
      />
      {errors.maiorDesafio && (
        <p className={errCls}>{errors.maiorDesafio.message}</p>
      )}
    </div>
  );
  const consentimento = (
    <>
      <label className="flex items-start gap-3 text-sm text-[#4a5270]">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 shrink-0 accent-brand"
          {...register("consentimentoLGPD")}
        />
        <span>
          Li e concordo com a{" "}
          <Link
            href="/politica-de-privacidade"
            target="_blank"
            className="font-medium text-brand underline underline-offset-2"
          >
            Política de Privacidade
          </Link>{" "}
          e autorizo o contato da Lone Mídia por WhatsApp, e-mail e telefone
          sobre este diagnóstico.
        </span>
      </label>
      {errors.consentimentoLGPD && (
        <p className={errCls}>{errors.consentimentoLGPD.message}</p>
      )}
    </>
  );
  const rodape = (
    <>
      {siteKey && (
        <Turnstile
          siteKey={siteKey}
          onSuccess={setToken}
          onExpire={() => setToken(null)}
          options={{ theme: "light" }}
        />
      )}

      {formError && (
        <p className="rounded-md border border-[#f3c4c0] bg-[#fdecea] px-4 py-2.5 text-sm text-[#a5241b]">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-md bg-brand px-7 py-4 text-[1.08rem] font-semibold text-white shadow-[0_12px_24px_-12px_rgba(31,75,250,0.9)] transition hover:bg-brand-hi focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
    <>
            <Loader2 className="h-5 w-5 animate-spin" /> Enviando…
    </>
      ) : (
    <>
            <span className="sm:hidden">Quero meu diagnóstico</span>
            <span className="hidden sm:inline">Quero meu diagnóstico gratuito</span>
    </>
      )}
    </button>

    <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#5a6380]">
      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
      Resposta {SITE.prazoResposta}. Sem custo e sem compromisso.
    </p>
    </>
  );

  if (etapas) {
    const seg = watch("segmento");
    const fat = watch("faturamento");
    const opcao =
      "min-h-12 w-full rounded-md border border-[#d3d9e6] bg-white px-3 py-2.5 text-left text-[0.95rem] font-medium text-night transition hover:border-brand hover:bg-[#f3f6ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40";
    const ativa = "border-brand bg-[#eaf0ff] text-brand";
    return (
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
        <div className="pb-1">
          <p className="display text-[1.6rem] text-night">
            Seu diagnóstico <span className="enfase text-brand">gratuito</span>
          </p>
          <div className="mt-3 flex items-center gap-3" aria-hidden="true">
            <div className="h-1.5 flex-1 rounded-full bg-[#e3e8f5]">
              <div className="h-1.5 rounded-full bg-brand transition-[width]" style={{ width: `${(etapa / 3) * 100}%` }} />
            </div>
            <span className="text-xs font-semibold text-[#5a6380]">Etapa {etapa} de 3</span>
          </div>
        </div>
        {honeypot}

        {etapa === 1 && (
          <fieldset>
            <legend className="text-lg font-semibold text-night">Qual é o ramo da sua empresa?</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {SEGMENTOS.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={seg === s}
                  onClick={() => {
                    setValue("segmento", s, { shouldValidate: true });
                    irPara(2);
                  }}
                  className={cn(opcao, seg === s && ativa)}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {etapa === 2 && (
          <fieldset>
            <legend className="text-lg font-semibold text-night">Quanto a empresa fatura por mês?</legend>
            {seg && (
              <p className="mt-1 text-sm text-[#5a6380]">
                Ramo: {seg} ·{" "}
                <button type="button" onClick={() => setEtapa(1)} className="font-semibold text-brand underline underline-offset-2">
                  trocar
                </button>
              </p>
            )}
            <div className="mt-3 grid gap-2">
              {FATURAMENTO_FAIXAS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={fat === f.value}
                  onClick={() => {
                    setValue("faturamento", f.value, { shouldValidate: true });
                    irPara(3);
                  }}
                  className={cn(opcao, fat === f.value && ativa)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {etapa === 3 && (
          <>
            <p className="text-lg font-semibold text-night">Para quem o especialista vai mandar o diagnóstico?</p>
            {campoNome}
            {camposWhatsEmpresa}
            {campoEmail}
            {campoDesafio}
            {consentimento}
            {(errors.segmento || errors.faturamento) && (
              <p className={errCls}>Falta escolher o ramo e o faturamento: use o “Voltar”.</p>
            )}
            {rodape}
          </>
        )}

        {etapa > 1 && (
          <button
            type="button"
            onClick={() => setEtapa(etapa - 1)}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#4a5270] hover:text-night"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar
          </button>
        )}
        {etapa < 3 && (
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#5a6380]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Leva menos de 1 minuto. Sem custo e sem compromisso.
          </p>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
      <div className="pb-2">
        <p className="display text-[1.7rem] text-night">
          Fale com um <span className="enfase text-brand">especialista</span>
        </p>
        <p className="mt-1 text-sm text-[#4a5270]">Diagnóstico gratuito. Leva menos de um minuto.</p>
      </div>
      {honeypot}

      {campoNome}

      {camposWhatsEmpresa}

      {campoEmail}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <label htmlFor="segmento" className={labelCls}>
            Qual o seu segmento? *
          </label>
          <select
            id="segmento"
            defaultValue=""
            className={cn(inputCls, errors.segmento && "border-[#c8261d]")}
            {...register("segmento")}
          >
            <option value="" disabled>
              Seu segmento
            </option>
            {SEGMENTOS.map((s) => (
              <option key={s} value={s} className="bg-white text-night">
                {s}
              </option>
            ))}
          </select>
          {errors.segmento && (
            <p className={errCls}>{errors.segmento.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="faturamento" className={labelCls}>
            Faturamento mensal *
          </label>
          <select
            id="faturamento"
            defaultValue=""
            className={cn(inputCls, errors.faturamento && "border-[#c8261d]")}
            {...register("faturamento")}
          >
            <option value="" disabled>
              Faturamento por mês
            </option>
            {FATURAMENTO_FAIXAS.map((f) => (
              <option key={f.value} value={f.value} className="bg-white text-night">
                {f.label}
              </option>
            ))}
          </select>
          {errors.faturamento && (
            <p className={errCls}>{errors.faturamento.message}</p>
          )}
        </div>
      </div>

      {campoDesafio}

      {consentimento}

      {rodape}
    </form>
  );
}
