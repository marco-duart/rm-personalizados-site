import type { ShippingQuote, ViaCepResponse } from "@/types";

/**
 * Endereço base da loja (origem do frete).
 * CEP: 75260-686 — Senador Canedo/GO
 * Cobramos frete apenas a partir de 7km deste ponto.
 */
export const STORE_ORIGIN = {
  cep: "75260-686",
  lat: -16.7019,
  lng: -49.0917,
  label: "Senador Canedo/GO",
};

/**
 * TODO: Integrar Mapbox Geocoding API para converter o endereço em coordenadas.
 * Endpoint: https://api.mapbox.com/geocoding/v5/mapbox.places/{query}.json
 */
async function geocodeAddress(_address: ViaCepResponse): Promise<{ lat: number; lng: number }> {
  // Mock: retorna uma coordenada com pequeno jitter ao redor da loja.
  const jitter = () => (Math.random() - 0.5) * 0.2;
  return { lat: STORE_ORIGIN.lat + jitter(), lng: STORE_ORIGIN.lng + jitter() };
}

/**
 * TODO: Integrar Mapbox Directions API para calcular distância real entre a loja e o destino.
 * Endpoint: https://api.mapbox.com/directions/v5/mapbox/driving/{origin};{destination}
 */
async function computeDistanceKm(coords: { lat: number; lng: number }): Promise<number> {
  const dLat = (coords.lat - STORE_ORIGIN.lat) * 111;
  const dLng =
    (coords.lng - STORE_ORIGIN.lng) * 111 * Math.cos((STORE_ORIGIN.lat * Math.PI) / 180);
  return Math.sqrt(dLat * dLat + dLng * dLng);
}

/**
 * TODO: Integrar Uber Direct API para preço em tempo real.
 * Endpoint: https://api.uber.com/v1/customers/{customer_id}/delivery_quotes
 */
async function quoteUberDirect(distanceKm: number): Promise<{ priceCents: number; etaMinutes: number }> {
  const base = 800; // R$ 8,00
  const perKm = 220; // R$ 2,20 / km
  return {
    priceCents: Math.round(base + distanceKm * perKm),
    etaMinutes: Math.round(20 + distanceKm * 3),
  };
}

export const FREE_SHIPPING_KM = 7;

export async function quoteShipping(address: ViaCepResponse): Promise<ShippingQuote> {
  const coords = await geocodeAddress(address);
  const distanceKm = await computeDistanceKm(coords);

  if (distanceKm <= FREE_SHIPPING_KM) {
    return { free: true, distanceKm, priceCents: 0, etaMinutes: 30 };
  }

  const { priceCents, etaMinutes } = await quoteUberDirect(distanceKm);
  return { free: false, distanceKm, priceCents, etaMinutes };
}
