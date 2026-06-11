import { useMemo } from "react";
import catalogData from "@/data/catalog.json";
import type { Catalogo, Produto } from "@/types";

const catalog = catalogData as Catalogo;

export function useCatalog() {
  return catalog;
}

interface FilterArgs {
  query?: string;
  tags?: string[];
  tipo?: string | null;
  ocasiao?: string | null;
}

export function useFilteredProducts({
  query = "",
  tags = [],
  tipo = null,
  ocasiao = null,
}: FilterArgs): Produto[] {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.produtos.filter((p) => {
      if (!p.ativo) return false;
      if (tipo && p.tipo !== tipo) return false;
      if (ocasiao && !p.datas.includes(ocasiao)) return false;

      if (tags.length > 0) {
        const hay = [p.nome, p.descricao, ...p.tags, p.tipo, ...p.datas]
          .join(" ")
          .toLowerCase();
        if (!tags.every((t) => hay.includes(t.toLowerCase()))) return false;
      }

      if (q) {
        const hay = [p.nome, p.descricao, ...p.tags, p.tipo, ...p.datas]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, tags, tipo, ocasiao]);
}

export function useProduct(id?: string): Produto | undefined {
  return useMemo(
    () => catalog.produtos.find((p) => p.id === id),
    [id]
  );
}
