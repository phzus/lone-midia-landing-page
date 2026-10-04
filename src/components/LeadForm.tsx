"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";
import { Loader2, CheckCircle2, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import Link from "next/link";
import { z } from "zod";
import { leadSchema, type Attribution } from "@/lib/lead-schema";
import { SEGMENTOS, FATURAMENTO_FAIXAS } from "@/lib/content";
import { trackContact, trackLead } from "@/lib/pixel";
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

export function LeadForm() {
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: { consentimentoLGPD: false },
    mode: "onTouched",
  });

  // Depois do envio guarda nome e empresa para a mensagem pronta do "Falar agora no WhatsApp".
  const [done, setDone] = useState<{ nome: string; empresa: string } | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const renderedAt = useRef<number>(0);
  const attribution = useRef<Attribution>({});
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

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
        trackLead(json.id ?? "lead", data.segmento);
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

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
      <div className="pb-2">
        <p className="display text-[1.7rem] text-night">
          Fale com um <span className="enfase text-brand">especialista</span>
        </p>
        <p className="mt-1 text-sm text-[#4a5270]">Diagnóstico gratuito. Leva menos de um minuto.</p>
      </div>
      {/* Honeypot — invisível para humanos */}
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
    </form>
  );
}
