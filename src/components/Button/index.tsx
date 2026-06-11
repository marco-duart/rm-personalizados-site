import type { ButtonHTMLAttributes, ReactNode } from "react";
import * as S from "./styles";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  full?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  full = false,
  children,
  ...rest
}: ButtonProps) {
  return (
    <S.Container $variant={variant} $size={size} $full={full} {...rest}>
      {children}
    </S.Container>
  );
}
