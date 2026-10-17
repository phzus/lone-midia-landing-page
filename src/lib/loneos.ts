import crypto from "node:crypto";
import { FATURAMENTO_FAIXAS } from "@/lib/content";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Manda o cadastro para o comercial do Lone OS (painel.lonemidia.com), que cria o lead Novo com o
 * WhatsApp pronto para um clique e avisa quem cuida das vendas. Mesmo esquema do n8n: HMAC-SHA256 de
 * `${timestamp}.${corpo}` nos cabeçalhos x-lone-timestamp / x-lone-signature, 3 tentativas.
 * Server-only. Sem LONEOS_LEAD_URL/LONEOS_LEAD_SECRET só registra aviso — o site não quebra.
 */
export async function forwardToLoneOs(payload: { id: string; lead: { faturamento?: string } & Record<string, unknown> } & Record<string, unknown>): Promise<boolean> {
  const url = process.env.LONEOS_LEAD_URL;
  const secret = process.env.LONEOS_LEAD_SECRET;
  if (!url || !secret) {
    console.warn(`[lead] LONEOS_LEAD_URL/SECRET ausente — lead ${payload.id} não enviado ao Lone OS`);
    return false;
  }
  // O Lone OS não conhece os códigos de faixa do formulário: vai o rótulo junto.
  const faturamentoRotulo = FATURAMENTO_FAIXAS.find((f) => f.value === payload.lead.faturamento)?.label;
  const bodyStr = JSON.stringify({ ...payload, lead: { ...payload.lead, faturamentoRotulo } });

  for (const delay of [0, 500, 1500]) {
    if (delay) await sleep(delay);
    const timestamp = Date.now().toString();
    const sig = crypto.createHmac("sha256", secret).update(`${timestamp}.${bodyStr}`).digest("hex");
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json", "x-lone-timestamp": timestamp, "x-lone-signature": `sha256=${sig}` },
        body: bodyStr,
        signal: ctrl.signal,
      });
      clearTimeout(t);
      if (res.ok) return true;
      if (res.status < 500) {
        console.error(`[lead] Lone OS recusou lead ${payload.id}: HTTP ${res.status}`);
        return false; // 4xx: não adianta repetir
      }
    } catch {
      // rede/timeout → tenta de novo
    }
  }
  console.error(`[lead] Lone OS indisponível — lead ${payload.id} ficou só na planilha/WhatsApp`);
  return false;
}
