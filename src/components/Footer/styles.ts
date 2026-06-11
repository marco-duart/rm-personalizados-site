import styled from "styled-components";

export const Wrap = styled.footer`
  background: ${({ theme }) => theme.colors.darkBrown};
  color: #f3e7d8;
  margin-top: 80px;
`;

export const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 16px 24px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1.2fr 1fr 1.2fr;
    padding: 64px 32px 32px;
  }
`;

export const Col = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  h4 {
    color: #fff;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 4px;
    font-family: ${({ theme }) => theme.fonts.body};
    font-weight: 700;
  }

  p, a {
    font-size: 14px;
    color: #e0cdb8;
    line-height: 1.6;
  }
  a:hover { color: ${({ theme }) => theme.colors.sand}; }
`;

export const MapCol = styled(Col)`
  gap: 10px;

  > a {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.sand};
  }
`;

export const MapCard = styled.div`
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(0, 0, 0, 0.2);
  height: 180px;

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
    filter: saturate(0.9);
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;

  img { height: 56px; width: auto; filter: brightness(0) invert(1); }
  strong {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 22px;
    color: #fff;
  }
`;

export const Socials = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 8px;

  a {
    width: 40px;
    height: 40px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    transition: background 0.18s ease;

    &:hover { background: ${({ theme }) => theme.colors.rose}; color: #fff; }
  }
`;

export const Legal = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 18px 16px;
  text-align: center;
  font-size: 12px;
  color: #c8b6a0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;

  div {
    display: flex;
    flex-direction: column;
    gap: 2px;
    align-items: center;
  }

  strong { color: #fff; font-size: 13px; }

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: row;
    justify-content: space-between;
    padding: 18px 32px;

    div {
      flex-direction: row;
      gap: 10px;
    }
  }
`;
