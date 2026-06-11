import { Link, NavLink } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import logo from "@/assets/images/logo.png";
import * as S from "./styles";

export function Header() {
  const count = useCart((s) => s.count());
  const open = useCart((s) => s.open);

  return (
    <S.HeaderBar>
      <S.Inner>
        <S.Brand as={Link} to="/">
          <img src={logo} alt="RM Personalizados" />
          <span>RM Personalizados</span>
        </S.Brand>

        <S.Nav>
          <NavLink to="/" end>Catálogo</NavLink>
          <NavLink to="/contato">Fale conosco</NavLink>
        </S.Nav>

        <S.CartBtn onClick={open} aria-label="Abrir carrinho">
          <ShoppingBag size={20} />
          {count > 0 && <S.Counter>{count}</S.Counter>}
        </S.CartBtn>
      </S.Inner>
    </S.HeaderBar>
  );
}
