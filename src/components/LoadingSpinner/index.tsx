import * as S from "./styles";

export function LoadingSpinner({ size = 24 }: { size?: number }) {
  return (
    <S.Wrap>
      <S.Spinner $size={size} aria-label="Carregando" />
    </S.Wrap>
  );
}
