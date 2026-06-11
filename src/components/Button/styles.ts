import styled, { css } from "styled-components";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const variants = {
  primary: css`
    background: ${({ theme }) => theme.colors.rose};
    color: #fff;
    &:hover:not(:disabled) { background: #a83e50; }
  `,
  secondary: css`
    background: ${({ theme }) => theme.colors.darkBrown};
    color: #fff;
    &:hover:not(:disabled) { background: #3a2d26; }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.darkBrown};
    &:hover:not(:disabled) { background: rgba(75, 59, 50, 0.06); }
  `,
  outline: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.darkBrown};
    border: 1.5px solid ${({ theme }) => theme.colors.darkBrown};
    &:hover:not(:disabled) { background: ${({ theme }) => theme.colors.darkBrown}; color: #fff; }
  `,
};

const sizes = {
  sm: css` padding: 8px 14px; font-size: 13px; `,
  md: css` padding: 12px 20px; font-size: 14px; `,
  lg: css` padding: 16px 28px; font-size: 16px; `,
};

export const Container = styled.button<{ $variant: Variant; $size: Size; $full?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 600;
  border-radius: ${({ theme }) => theme.radii.pill};
  transition: all 0.18s ease;
  letter-spacing: 0.01em;
  width: ${({ $full }) => ($full ? "100%" : "auto")};
  ${({ $variant }) => variants[$variant]}
  ${({ $size }) => sizes[$size]}

  &:disabled { opacity: 0.55; cursor: not-allowed; }
  &:active:not(:disabled) { transform: translateY(1px); }
`;
