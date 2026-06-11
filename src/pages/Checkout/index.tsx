import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useCart } from "@/hooks/useCart";
import { useShipping } from "@/hooks/useShipping";
import { formatBRL, formatCep } from "@/utils/format";
import { Button } from "@/components/Button";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { buildWhatsAppMessage, openWhatsApp } from "@/utils/whatsapp";
import * as S from "./styles";

export function Checkout() {
  const navigate = useNavigate();
  const { items, total, clear } = useCart();
  const subtotal = total();
  const { loading, address, quote, error, calculate } = useShipping();
  const [cep, setCep] = useState("");

  const onCalc = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await calculate(cep);
    } catch {
      /* erro já tratado pelo hook */
    }
  };

  const freteValor = quote && !quote.free && quote.priceCents != null ? quote.priceCents / 100 : null;
  const totalFinal = subtotal + (freteValor ?? 0);

  const onFinalize = () => {
    if (items.length === 0) return;
    const enderecoStr = address
      ? `${address.logradouro}, ${address.bairro}, ${address.localidade}/${address.uf}`
      : undefined;
    const message = buildWhatsAppMessage({
      items,
      total: subtotal,
      cep: cep || undefined,
      endereco: enderecoStr,
      freteValor,
      freteGratis: quote?.free,
    });
    openWhatsApp(message);
    toast.success("Te encaminhamos pro WhatsApp para fechar o pedido!");
    setTimeout(() => {
      clear();
      navigate("/");
    }, 1200);
  };

  if (items.length === 0) {
    return (
      <S.Wrap>
        <h1>Checkout</h1>
        <S.EmptyMsg>
          Seu carrinho está vazio.
          <br />
          <Link to="/" style={{ color: "#c24b5f", fontWeight: 600 }}>
            Voltar ao catálogo
          </Link>
        </S.EmptyMsg>
      </S.Wrap>
    );
  }

  return (
    <S.Wrap>
      <h1>Finalize seu pedido</h1>

      <S.Grid>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <S.Card>
            <h2>Entrega</h2>
            <form onSubmit={onCalc}>
              <S.CepRow>
                <S.Input
                  value={cep}
                  onChange={(e) => setCep(formatCep(e.target.value))}
                  placeholder="Seu CEP"
                  inputMode="numeric"
                  maxLength={9}
                />
                <Button type="submit" variant="secondary" disabled={loading || cep.length < 9}>
                  {loading ? <LoadingSpinner size={16} /> : "Calcular"}
                </Button>
              </S.CepRow>

              {address && (
                <S.AddressBox>
                  📍 {address.logradouro || "—"}
                  <br />
                  {address.bairro} — {address.localidade}/{address.uf}
                </S.AddressBox>
              )}

              {quote && quote.free && (
                <S.Quote $free>
                  <strong>🎉 Frete grátis!</strong>
                  <small>Você está a aproximadamente {quote.distanceKm.toFixed(1)} km da loja.</small>
                </S.Quote>
              )}

              {quote && !quote.free && freteValor != null && (
                <S.Quote>
                  <strong>Frete estimado: {formatBRL(freteValor)}</strong>
                  <small>
                    Distância aprox. {quote.distanceKm.toFixed(1)} km · Entrega em ~{quote.etaMinutes} min (via Uber Direct)
                  </small>
                </S.Quote>
              )}

              {error && <S.Error>{error}</S.Error>}
            </form>
          </S.Card>
        </div>

        <S.Card>
          <h2>Resumo do pedido</h2>
          {items.map(({ produto, quantidade }) => (
            <S.SummaryItem key={produto.id}>
              <span>
                {produto.nome} <small style={{ color: "#8a7765" }}>× {quantidade}</small>
              </span>
              <strong>{formatBRL(produto.preco * quantidade)}</strong>
            </S.SummaryItem>
          ))}

          <S.SummaryItem>
            <span>Subtotal</span>
            <strong>{formatBRL(subtotal)}</strong>
          </S.SummaryItem>

          {quote && (
            <S.SummaryItem>
              <span>Frete</span>
              <strong>{quote.free ? "Grátis" : freteValor != null ? formatBRL(freteValor) : "—"}</strong>
            </S.SummaryItem>
          )}

          <S.Total>
            <span>Total</span>
            <strong>{formatBRL(totalFinal)}</strong>
          </S.Total>

          <div style={{ marginTop: 18 }}>
            <Button variant="primary" size="lg" full onClick={onFinalize}>
              Fechar pedido no WhatsApp
            </Button>
          </div>
          <p style={{ fontSize: 12, color: "#8a7765", textAlign: "center", marginTop: 10 }}>
            Você será redirecionado para finalizar com nossa equipe.
          </p>
        </S.Card>
      </S.Grid>
    </S.Wrap>
  );
}
