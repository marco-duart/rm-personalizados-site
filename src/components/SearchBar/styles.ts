import styled from "styled-components";

export const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
`;

export const InputRow = styled.form`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.colors.white};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.pill};
  padding: 6px 6px 6px 18px;
  transition: border-color 0.18s ease;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.caramel};
  }
`;

export const Input = styled.input`
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.darkBrown};
  padding: 8px 0;
  &::placeholder { color: ${({ theme }) => theme.colors.muted}; }
`;

export const AddBtn = styled.button`
  background: ${({ theme }) => theme.colors.rose};
  color: #fff;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  &:hover { background: #a83e50; }
`;

export const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Tag = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: ${({ theme }) => theme.colors.sand};
  color: ${({ theme }) => theme.colors.darkBrown};
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 13px;
  font-weight: 600;

  &:hover { background: ${({ theme }) => theme.colors.blush}; }
`;

export const Suggest = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
`;

export const SuggestLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.muted};
  margin-right: 4px;
`;

export const Chip = styled.button<{ $active?: boolean }>`
  font-size: 12px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme, $active }) => ($active ? theme.colors.darkBrown : "transparent")};
  color: ${({ theme, $active }) => ($active ? "#fff" : theme.colors.darkBrown)};
  border: 1px solid ${({ theme, $active }) => ($active ? theme.colors.darkBrown : theme.colors.border)};
  transition: all 0.15s ease;

  &:hover { background: ${({ theme }) => theme.colors.darkBrown}; color: #fff; border-color: ${({ theme }) => theme.colors.darkBrown}; }
`;
