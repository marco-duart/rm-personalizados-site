import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { useProduct, useCatalog } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { formatBRL } from "@/utils/format";
import { Button } from "@/components/Button";
import * as S from "./styles";

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const produto = useProduct(id);
  const { tipos } = useCatalog();
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);
  const [qty, setQty] = useState(1);

  if (!produto) {
    return (
      <S.Wrap>
        <p>Produto não encontrado.</p>
        <Link to="/">Voltar ao catálogo</Link>
      </S.Wrap>
    );
  }

  const tipoNome = tipos.find((t) => t.id === produto.tipo)?.nome ?? produto.tipo;

  const handleAdd = () => {
    add(produto, qty);
    toast.success(`${produto.nome} adicionado ao carrinho`);
    open();
  };

  const handleBuyNow = () => {
    add(produto, qty);
    navigate("/checkout");
  };

  return (
    <S.Wrap>
      <S.Back onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Voltar
      </S.Back>

      <S.Grid>
        <S.ImageBox>
          <img src={produto.imagem} alt={produto.nome} />
        </S.ImageBox>

        <S.Info>
          <small style={{ textTransform: "uppercase", fontSize: 12, letterSpacing: "0.08em", color: "#8a7765", fontWeight: 600 }}>
            {tipoNome}
          </small>
          <h1>{produto.nome}</h1>
          <S.Price>{formatBRL(produto.preco)}</S.Price>
          <S.Desc>{produto.descricao}</S.Desc>

          <S.Tags>
            {produto.tags.map((t) => (
              <S.Tag key={t}>#{t}</S.Tag>
            ))}
          </S.Tags>

          <S.QtyRow>
            <span>Quantidade:</span>
            <div>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <strong>{qty}</strong>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
          </S.QtyRow>

          <S.Actions>
            <Button variant="outline" size="lg" onClick={handleAdd}>
              Adicionar ao carrinho
            </Button>
            <Button variant="primary" size="lg" onClick={handleBuyNow}>
              Comprar agora
            </Button>
          </S.Actions>
        </S.Info>
      </S.Grid>
    </S.Wrap>
  );
}
