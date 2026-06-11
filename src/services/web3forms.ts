import { externalApi } from "./http";

// TODO: substituir pelo access key real do Web3Forms (https://web3forms.com/).
const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";

export interface ContactPayload {
  nome: string;
  email: string;
  mensagem: string;
  telefone?: string;
}

export async function sendContact(payload: ContactPayload): Promise<void> {
  if (WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
    // Modo mock — apenas loga até que a chave seja configurada.
    console.info("[web3forms:mock]", payload);
    await new Promise((r) => setTimeout(r, 600));
    return;
  }

  await externalApi.post("https://api.web3forms.com/submit", {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: "Novo contato — RM Personalizados",
    from_name: payload.nome,
    ...payload,
  });
}
