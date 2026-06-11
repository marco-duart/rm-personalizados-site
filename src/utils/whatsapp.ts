import type { CartItem } from "@/types";
import { formatBRL } from "./format";

export const WHATSAPP_NUMBER = "5562995068530";

interface BuildMessageParams {
  items: CartItem[];
  total: number;
  cep?: string;
  endereco?: string;
  freteValor?: number | null;
  freteGratis?: boolean;
}

export const buildWhatsAppMessage = ({
  items,
  total,
  cep,
  endereco,
  freteValor,
  freteGratis,
}: BuildMessageParams): string => {
  const linhas = [
    "*Olá, RM Personalizados!* 💝",
    "Gostaria de encomendar os seguintes personalizados:",
    "",
    ...items.map(
      (i) =>
        `• *${i.produto.nome}* (x${i.quantidade}) — ${formatBRL(
          i.produto.preco * i.quantidade
        )}`
    ),
    "",
    `*Subtotal:* ${formatBRL(total)}`,
  ];

  if (freteGratis) {
    linhas.push("*Frete:* Grátis 🎉 (até 7km)");
  } else if (typeof freteValor === "number") {
    linhas.push(`*Frete estimado:* ${formatBRL(freteValor)}`);
    linhas.push(`*Total com frete:* ${formatBRL(total + freteValor)}`);
  }

  if (cep) linhas.push("", `*CEP:* ${cep}`);
  if (endereco) linhas.push(`*Endereço:* ${endereco}`);

  linhas.push("", "Aguardo retorno para fechar o pedido. Obrigada! 🤎");

  return linhas.join("\n");
};

export const openWhatsApp = (message: string) => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
};
