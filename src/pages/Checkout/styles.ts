import styled from "styled-components";

export const Wrap = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 24px 16px 48px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 40px 32px 64px;
  }

  h1 {
    font-size: clamp(26px, 4vw, 34px);
    margin-bottom: 24px;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1.2fr 1fr;
  }
`;

export const Card = styled.section`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 20px;
  box-shadow: ${({ theme }) => theme.shadows.sm};

  h2 {
    font-size: 18px;
    margin-bottom: 14px;
    font-family: ${({ theme }) => theme.fonts.heading};
  }
`;

export const CepRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
`;

export const Input = styled.input`
  flex: 1;
  padding: 12px 14px;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 15px;
  background: ${({ theme }) => theme.colors.cream};

  &:focus { outline: none; border-color: ${({ theme }) => theme.colors.caramel}; }
`;

export const AddressBox = styled.div`
  background: ${({ theme }) => theme.colors.cream};
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.darkBrown};
  line-height: 1.5;
  margin-top: 8px;
`;

export const Quote = styled.div<{ $free?: boolean }>`
  margin-top: 12px;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme, $free }) => ($free ? "rgba(58, 139, 92, 0.1)" : theme.colors.cream)};
  border: 1.5px solid ${({ theme, $free }) => ($free ? theme.colors.success : theme.colors.border)};
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    color: ${({ theme, $free }) => ($free ? theme.colors.success : theme.colors.darkBrown)};
    font-size: 15px;
  }
  small { color: ${({ theme }) => theme.colors.muted}; font-size: 12px; }
`;

export const Error = styled.div`
  margin-top: 10px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.rose};
`;

export const SummaryItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
  border-bottom: 1px dashed ${({ theme }) => theme.colors.border};

  &:last-of-type { border-bottom: none; }
`;

export const Total = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 2px solid ${({ theme }) => theme.colors.darkBrown};

  strong {
    font-size: 22px;
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.darkBrown};
  }
`;

export const EmptyMsg = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.colors.muted};
`;
