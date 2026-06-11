import styled from "styled-components";

export const HeaderBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: ${({ theme }) => theme.colors.cream};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  backdrop-filter: blur(8px);
`;

export const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 16px 32px;
  }
`;

export const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;

  img {
    height: 44px;
    width: auto;
  }

  span {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-weight: 600;
    font-size: 18px;
    color: ${({ theme }) => theme.colors.darkBrown};

    @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
      display: none;
    }
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 18px;
  margin-left: auto;
  margin-right: 12px;

  a {
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.darkBrown};
    padding: 6px 4px;
    border-bottom: 2px solid transparent;
    transition: border-color 0.18s ease, color 0.18s ease;

    &.active,
    &:hover {
      color: ${({ theme }) => theme.colors.rose};
      border-bottom-color: ${({ theme }) => theme.colors.rose};
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    gap: 12px;
    a { font-size: 13px; }
  }
`;

export const CartBtn = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.darkBrown};
  color: #fff;
  transition: transform 0.15s ease;

  &:hover { transform: scale(1.05); }
`;

export const Counter = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  background: ${({ theme }) => theme.colors.rose};
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid ${({ theme }) => theme.colors.cream};
`;
