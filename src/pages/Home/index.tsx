import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";
import { useCatalog, useFilteredProducts } from "@/hooks/useProducts";
import * as S from "./styles";

export function Home() {
  const { tipos, ocasioes, produtos } = useCatalog();
  const [query, setQuery] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tipo, setTipo] = useState<string | null>(null);
  const [ocasiao, setOcasiao] = useState<string | null>(null);

  const filtered = useFilteredProducts({ query, tags, tipo, ocasiao });

  const suggestions = useMemo(() => {
    const allTags = new Set<string>();
    produtos.forEach((p) => p.tags.forEach((t) => allTags.add(t)));
    return Array.from(allTags).slice(0, 10);
  }, [produtos]);

  const addTag = (t: string) => setTags((prev) => (prev.includes(t) ? prev : [...prev, t]));
  const removeTag = (t: string) => setTags((prev) => prev.filter((x) => x !== t));

  return (
    <>
      <S.Hero>
        <S.HeroInner>
          <small>RM Personalizados</small>
          <h1>Presentes únicos feitos com carinho</h1>
          <p>
            Cestas, canecas, copos Stanley com gravação, fotos e porta-retratos
            personalizados para tornar cada ocasião inesquecível.
          </p>
        </S.HeroInner>
      </S.Hero>

      <S.SearchSection>
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          tags={tags}
          onAddTag={addTag}
          onRemoveTag={removeTag}
          suggestions={suggestions}
        />

        <S.Filters>
          <S.FilterChip $active={tipo === null} onClick={() => setTipo(null)}>
            Todos os tipos
          </S.FilterChip>
          {tipos.map((t) => (
            <S.FilterChip
              key={t.id}
              $active={tipo === t.id}
              onClick={() => setTipo(tipo === t.id ? null : t.id)}
            >
              {t.nome}
            </S.FilterChip>
          ))}
        </S.Filters>

        <S.Filters>
          <S.FilterChip $active={ocasiao === null} onClick={() => setOcasiao(null)}>
            Todas as ocasiões
          </S.FilterChip>
          {ocasioes.map((o) => (
            <S.FilterChip
              key={o.id}
              $active={ocasiao === o.id}
              onClick={() => setOcasiao(ocasiao === o.id ? null : o.id)}
            >
              {o.nome}
            </S.FilterChip>
          ))}
        </S.Filters>
      </S.SearchSection>

      <S.Section style={{ paddingTop: 8 }}>
        <S.ResultsHead>
          <h2>Catálogo</h2>
          <span>
            {filtered.length} produto{filtered.length === 1 ? "" : "s"} encontrado
            {filtered.length === 1 ? "" : "s"}
          </span>
        </S.ResultsHead>

        {filtered.length === 0 ? (
          <S.Empty>
            <strong>Nenhum produto encontrado</strong>
            Tente remover algumas tags ou ajustar a busca.
          </S.Empty>
        ) : (
          <S.Grid>
            {filtered.map((p) => (
              <ProductCard key={p.id} produto={p} />
            ))}
          </S.Grid>
        )}
      </S.Section>
    </>
  );
}
