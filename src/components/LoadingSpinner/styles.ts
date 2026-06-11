import styled, { keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const Spinner = styled.div<{ $size?: number }>`
  width: ${({ $size = 24 }) => $size}px;
  height: ${({ $size = 24 }) => $size}px;
  border: 2.5px solid ${({ theme }) => theme.colors.border};
  border-top-color: ${({ theme }) => theme.colors.rose};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

export const Wrap = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;
