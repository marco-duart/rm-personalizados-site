import styled from "styled-components";

export const Wrap = styled.div`
  max-width: 760px;
  margin: 0 auto;
  padding: 24px 16px 48px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 40px 32px 64px;
  }
`;

export const Header = styled.header`
  text-align: center;
  margin-bottom: 28px;

  h1 {
    font-size: clamp(28px, 4vw, 36px);
    margin-bottom: 8px;
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    max-width: 520px;
    margin: 0 auto;
  }
`;

export const Card = styled.section`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadows.sm};
  display: flex;
  flex-direction: column;
  gap: 14px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 32px;
  }
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.darkBrown};
  }
`;

export const Input = styled.input`
  padding: 12px 14px;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 15px;
  background: ${({ theme }) => theme.colors.cream};
  font-family: inherit;

  &:focus { outline: none; border-color: ${({ theme }) => theme.colors.caramel}; }
`;

export const Textarea = styled.textarea`
  padding: 12px 14px;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 15px;
  background: ${({ theme }) => theme.colors.cream};
  font-family: inherit;
  resize: vertical;

  &:focus { outline: none; border-color: ${({ theme }) => theme.colors.caramel}; }
`;

export const Hint = styled.small`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
  text-align: center;

  code {
    background: ${({ theme }) => theme.colors.cream};
    padding: 2px 6px;
    border-radius: 4px;
  }
`;
