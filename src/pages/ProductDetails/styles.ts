import styled from "styled-components";

export const Wrap = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 16px 48px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 40px 32px 64px;
  }
`;

export const Back = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
  margin-bottom: 20px;
  &:hover { color: ${({ theme }) => theme.colors.rose}; }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1.1fr 1fr;
    gap: 48px;
  }
`;

export const ImageBox = styled.div`
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.border};
  aspect-ratio: 1 / 1;

  img { width: 100%; height: 100%; object-fit: cover; }
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  h1 {
    font-size: clamp(26px, 4vw, 36px);
    font-family: ${({ theme }) => theme.fonts.heading};
  }
`;

export const Price = styled.div`
  font-size: 32px;
  color: ${({ theme }) => theme.colors.rose};
  font-weight: 700;
  font-family: ${({ theme }) => theme.fonts.heading};
`;

export const Desc = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 15px;
  line-height: 1.7;
`;

export const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const Tag = styled.span`
  background: ${({ theme }) => theme.colors.sand};
  color: ${({ theme }) => theme.colors.darkBrown};
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 12px;
  font-weight: 600;
`;

export const QtyRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  span { font-weight: 600; }

  div {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: ${({ theme }) => theme.colors.white};
    border: 1.5px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radii.pill};
    padding: 4px;
  }
  button {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.colors.darkBrown};
    &:hover { background: ${({ theme }) => theme.colors.border}; }
  }
  strong { min-width: 28px; text-align: center; font-size: 16px; }
`;

export const Actions = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 8px;
`;
