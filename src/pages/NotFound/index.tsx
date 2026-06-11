import { Link } from "react-router-dom";
import { Button } from "@/components/Button";
import * as S from "./styles";

export function NotFound() {
  return (
    <S.Wrap>
      <h1>404</h1>
      <p>Esta página não existe ou foi movida.</p>
      <Link to="/">
        <Button variant="primary">Voltar para o catálogo</Button>
      </Link>
    </S.Wrap>
  );
}
