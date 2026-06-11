export interface Tipo {
  id: string;
  nome: string;
}

export interface Ocasiao {
  id: string;
  nome: string;
}

export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  tipo: string;
  datas: string[];
  tags: string[];
  imagem: string;
  ativo: boolean;
}

export interface Catalogo {
  tipos: Tipo[];
  ocasioes: Ocasiao[];
  produtos: Produto[];
}

export interface CartItem {
  produto: Produto;
  quantidade: number;
}

export interface ViaCepResponse {
  cep: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

export interface ShippingQuote {
  free: boolean;
  distanceKm: number;
  priceCents: number | null;
  etaMinutes: number | null;
}
