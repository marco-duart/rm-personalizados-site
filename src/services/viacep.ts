import { viaCepApi } from "./http";
import { onlyDigits } from "@/utils/format";
import type { ViaCepResponse } from "@/types";

export async function fetchAddressByCep(cep: string): Promise<ViaCepResponse> {
  const clean = onlyDigits(cep);
  if (clean.length !== 8) throw new Error("CEP inválido");
  const { data } = await viaCepApi.get<ViaCepResponse>(`/${clean}/json/`);
  if (data.erro) throw new Error("CEP não encontrado");
  return data;
}
