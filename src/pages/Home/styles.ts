import styled from "styled-components";

export const Hero = styled.section`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.blush} 0%, ${({ theme }) => theme.colors.sand} 100%);
  padding: 48px 16px 56px;
  text-align: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 80px 32px 88px;
  }
`;

export const HeroInner = styled.div`
  max-width: 720px;
  margin: 0 auto;

  small {
    display: inline-block;
    background: rgba(255, 255, 255, 0.5);
    color: ${({ theme }) => theme.colors.darkBrown};
    padding: 6px 14px;
    border-radius: ${({ theme }) => theme.radii.pill};
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  h1 {
    font-size: clamp(32px, 6vw, 52px);
    line-height: 1.1;
    color: ${({ theme }) => theme.colors.darkBrown};
    margin-bottom: 12px;
    font-weight: 600;
  }

  p {
    font-size: 16px;
    color: ${({ theme }) => theme.colors.darkBrown};
    opacity: 0.85;
    max-width: 540px;
    margin: 0 auto;
  }
`;

export const Section = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 16px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 48px 32px;
  }
`;

export const SearchSection = styled(Section)`
  padding-top: 24px;
  padding-bottom: 24px;
`;

export const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 20px 0 8px;
`;

export const FilterChip = styled.button<{ $active?: boolean }>`
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme, $active }) => ($active ? theme.colors.rose : theme.colors.white)};
  color: ${({ theme, $active }) => ($active ? "#fff" : theme.colors.darkBrown)};
  border: 1.5px solid ${({ theme, $active }) => ($active ? theme.colors.rose : theme.colors.border)};
  font-size: 13px;
  font-weight: 600;
  transition: all 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.rose};
    color: ${({ theme, $active }) => ($active ? "#fff" : theme.colors.rose)};
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`;

export const ResultsHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 8px;

  h2 {
    font-size: 22px;
    font-weight: 600;
  }
  span {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 14px;
  }
`;

export const Empty = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.colors.muted};
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1px dashed ${({ theme }) => theme.colors.border};

  strong { display: block; margin-bottom: 6px; color: ${({ theme }) => theme.colors.darkBrown}; font-size: 17px; }
`;
