import styled from "styled-components";

export const Wrap = styled.div`
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
  gap: 12px;

  h1 {
    font-size: 80px;
    color: ${({ theme }) => theme.colors.rose};
    font-family: ${({ theme }) => theme.fonts.heading};
  }
  p { color: ${({ theme }) => theme.colors.muted}; margin-bottom: 16px; }
`;
