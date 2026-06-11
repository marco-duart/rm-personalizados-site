import { useNavigate } from "react-router-dom";
import { X, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatBRL } from "@/utils/format";
import { Button } from "@/components/Button";
import * as S from "./styles";

export function CartDrawer() {
  const navigate = useNavigate();
  const { isOpen, close, items, setQty, remove, total } = useCart();
  const subtotal = total();

  const goCheckout = () => {
    close();
    navigate("/checkout");
  };

  return (
    <>
      <S.Overlay $open={isOpen} onClick={close} aria-hidden={!isOpen} />
      <S.Drawer $open={isOpen} role="dialog" aria-label="Carrinho">
        <S.Top>
          <h3>Seu carrinho</h3>
          <button onClick={close} aria-label="Fechar carrinho">
            <X size={20} />
          </button>
        </S.Top>

        {items.length === 0 ? (
          <S.Empty>
            <ShoppingBag size={56} strokeWidth={1.3} />
            <strong>Seu carrinho está vazio</strong>
            <span>Explore o catálogo e adicione presentes especiais.</span>
          </S.Empty>
        ) : (
          <S.List>
            {items.map(({ produto, quantidade }) => (
              <S.Item key={produto.id}>
                <img src={produto.imagem} alt={produto.nome} />
                <S.ItemInfo>
                  <strong>{produto.nome}</strong>
                  <span>{formatBRL(produto.preco)}</span>
                  <S.QtyRow>
                    <button onClick={() => setQty(produto.id, quantidade - 1)} aria-label="Diminuir">−</button>
                    <span>{quantidade}</span>
                    <button onClick={() => setQty(produto.id, quantidade + 1)} aria-label="Aumentar">+</button>
                  </S.QtyRow>
                </S.ItemInfo>
                <S.RemoveBtn onClick={() => remove(produto.id)} aria-label="Remover">
                  <Trash2 size={18} />
                </S.RemoveBtn>
              </S.Item>
            ))}
          </S.List>
        )}

        {items.length > 0 && (
          <S.Bottom>
            <S.TotalRow>
              <span>Subtotal</span>
              <strong>{formatBRL(subtotal)}</strong>
            </S.TotalRow>
            <Button variant="primary" size="lg" full onClick={goCheckout}>
              Finalizar pedido
            </Button>
          </S.Bottom>
        )}
      </S.Drawer>
    </>
  );
}
