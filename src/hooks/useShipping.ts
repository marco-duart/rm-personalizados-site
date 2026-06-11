import { useCallback, useState } from "react";
import { fetchAddressByCep } from "@/services/viacep";
import { quoteShipping } from "@/services/shipping";
import type { ShippingQuote, ViaCepResponse } from "@/types";

interface State {
  loading: boolean;
  address: ViaCepResponse | null;
  quote: ShippingQuote | null;
  error: string | null;
}

export function useShipping() {
  const [state, setState] = useState<State>({
    loading: false,
    address: null,
    quote: null,
    error: null,
  });

  const calculate = useCallback(async (cep: string) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const address = await fetchAddressByCep(cep);
      const quote = await quoteShipping(address);
      setState({ loading: false, address, quote, error: null });
      return { address, quote };
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erro ao calcular frete";
      setState({ loading: false, address: null, quote: null, error: msg });
      throw err;
    }
  }, []);

  const reset = useCallback(
    () => setState({ loading: false, address: null, quote: null, error: null }),
    []
  );

  return { ...state, calculate, reset };
}
