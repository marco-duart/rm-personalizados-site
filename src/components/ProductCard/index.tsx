import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import type { Produto } from "@/types";
import { useCart } from "@/hooks/useCart";
import { formatBRL } from "@/utils/format";
import { useCatalog } from "@/hooks/useProducts";
import * as S from "./styles";

interface Props {
  produto: Produto;
}

export function ProductCard({ produto }: Props) {
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);
  const { tipos } = useCatalog();
  const tipoNome = tipos.find((t) => t.id === produto.tipo)?.nome ?? produto.tipo;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    add(produto, 1);
    toast.success(`${produto.nome} adicionado ao carrinho`);
    setTimeout(open, 300);
  };

  return (
    <S.Card>
      <Link to={`/produto/${produto.id}`} aria-label={produto.nome}>
        <S.ImageWrap>
          <img src={produto.imagem} alt={produto.nome} loading="lazy" />
          <S.Badge>{tipoNome}</S.Badge>
        </S.ImageWrap>
      </Link>
      <S.Body>
        <Link to={`/produto/${produto.id}`}>
          <S.Title>{produto.nome}</S.Title>
        </Link>
        <S.Desc>{produto.descricao}</S.Desc>
        <S.Footer>
          <S.Price>{formatBRL(produto.preco)}</S.Price>
          <S.AddBtn aria-label="Adicionar ao carrinho" onClick={handleAdd}>
            <Plus size={18} strokeWidth={2.5} />
          </S.AddBtn>
        </S.Footer>
      </S.Body>
    </S.Card>
  );
}
