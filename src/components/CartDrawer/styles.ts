import styled from "styled-components";

export const Overlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(75, 59, 50, 0.45);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
  transition: opacity 0.25s ease;
  z-index: 100;
`;

export const Drawer = styled.aside<{ $open: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 420px;
  background: ${({ theme }) => theme.colors.cream};
  display: flex;
  flex-direction: column;
  transform: translateX(${({ $open }) => ($open ? "0" : "100%")});
  transition: transform 0.3s ease;
  z-index: 101;
  box-shadow: -16px 0 40px rgba(0, 0, 0, 0.15);
`;

export const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  h3 {
    font-size: 20px;
    font-family: ${({ theme }) => theme.fonts.heading};
  }

  button {
    width: 36px;
    height: 36px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: ${({ theme }) => theme.colors.darkBrown};
    &:hover { background: ${({ theme }) => theme.colors.border}; }
  }
`;

export const List = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Empty = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 12px;
  color: ${({ theme }) => theme.colors.muted};
  padding: 40px 20px;

  svg { color: ${({ theme }) => theme.colors.sand}; }
`;

export const Item = styled.div`
  display: grid;
  grid-template-columns: 72px 1fr auto;
  gap: 12px;
  align-items: center;

  img {
    width: 72px;
    height: 72px;
    object-fit: cover;
    border-radius: ${({ theme }) => theme.radii.md};
  }
`;

export const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.darkBrown};
    line-height: 1.3;
  }
  span {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.rose};
    font-weight: 700;
  }
`;

export const QtyRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;

  button {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.darkBrown};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    &:hover { background: ${({ theme }) => theme.colors.sand}; }
  }
  span {
    font-size: 13px;
    font-weight: 600;
    min-width: 22px;
    text-align: center;
    color: ${({ theme }) => theme.colors.darkBrown};
  }
`;

export const RemoveBtn = styled.button`
  color: ${({ theme }) => theme.colors.muted};
  &:hover { color: ${({ theme }) => theme.colors.rose}; }
`;

export const Bottom = styled.div`
  padding: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background: #fff;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const TotalRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  span { color: ${({ theme }) => theme.colors.muted}; font-size: 14px; }
  strong {
    font-size: 22px;
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.darkBrown};
  }
`;
