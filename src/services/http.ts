import axios from "axios";

export const viaCepApi = axios.create({
  baseURL: "https://viacep.com.br/ws",
  timeout: 8000,
});

// TODO: trocar por instância autenticada quando integrar Mapbox/Uber Direct.
export const externalApi = axios.create({
  timeout: 10000,
});
