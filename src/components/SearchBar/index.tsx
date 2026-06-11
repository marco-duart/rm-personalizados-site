import { useState } from "react";
import { Search, Plus, X } from "lucide-react";
import * as S from "./styles";

interface Props {
  query: string;
  onQueryChange: (v: string) => void;
  tags: string[];
  onAddTag: (tag: string) => void;
  onRemoveTag: (tag: string) => void;
  suggestions?: string[];
}

export function SearchBar({
  query,
  onQueryChange,
  tags,
  onAddTag,
  onRemoveTag,
  suggestions = [],
}: Props) {
  const [input, setInput] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = input.trim();
    if (v && !tags.includes(v.toLowerCase())) {
      onAddTag(v.toLowerCase());
    }
    setInput("");
  };

  return (
    <S.Wrap>
      <S.InputRow onSubmit={submit}>
        <Search size={18} color="#8a7765" />
        <S.Input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Buscar presentes, ocasiões, cores..."
          type="search"
        />
        <S.Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="+ tag"
          style={{ maxWidth: 90 }}
          aria-label="Adicionar tag à busca"
        />
        <S.AddBtn type="submit" aria-label="Adicionar tag">
          <Plus size={16} />
        </S.AddBtn>
      </S.InputRow>

      {tags.length > 0 && (
        <S.Tags>
          {tags.map((t) => (
            <S.Tag key={t} onClick={() => onRemoveTag(t)} aria-label={`Remover ${t}`}>
              #{t} <X size={12} />
            </S.Tag>
          ))}
        </S.Tags>
      )}

      {suggestions.length > 0 && (
        <S.Suggest>
          <S.SuggestLabel>Sugestões:</S.SuggestLabel>
          {suggestions.map((s) => (
            <S.Chip
              key={s}
              $active={tags.includes(s)}
              onClick={() =>
                tags.includes(s) ? onRemoveTag(s) : onAddTag(s)
              }
            >
              {s}
            </S.Chip>
          ))}
        </S.Suggest>
      )}
    </S.Wrap>
  );
}
