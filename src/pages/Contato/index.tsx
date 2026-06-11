import { useState } from "react";
import toast from "react-hot-toast";
import { Send } from "lucide-react";
import { Button } from "@/components/Button";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { sendContact } from "@/services/web3forms";
import * as S from "./styles";

export function Contato() {
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", mensagem: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome || !form.email || !form.mensagem) {
      toast.error("Preencha nome, e-mail e mensagem.");
      return;
    }
    setLoading(true);
    try {
      await sendContact(form);
      toast.success("Mensagem enviada! Em breve entraremos em contato.");
      setForm({ nome: "", email: "", telefone: "", mensagem: "" });
    } catch {
      toast.error("Não foi possível enviar. Tente pelo WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <S.Wrap>
      <S.Header>
        <h1>Fale conosco</h1>
        <p>
          Tem uma ideia de presente personalizado? Envie sua mensagem que nossa equipe
          responde em até 24h.
        </p>
      </S.Header>

      <S.Card as="form" onSubmit={onSubmit}>
        <S.Row>
          <S.Field>
            <label htmlFor="nome">Nome *</label>
            <S.Input id="nome" name="nome" value={form.nome} onChange={onChange} placeholder="Seu nome" />
          </S.Field>
          <S.Field>
            <label htmlFor="email">E-mail *</label>
            <S.Input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="voce@email.com" />
          </S.Field>
        </S.Row>
        <S.Field>
          <label htmlFor="telefone">WhatsApp (opcional)</label>
          <S.Input id="telefone" name="telefone" value={form.telefone} onChange={onChange} placeholder="(62) 90000-0000" />
        </S.Field>
        <S.Field>
          <label htmlFor="mensagem">Mensagem *</label>
          <S.Textarea
            id="mensagem"
            name="mensagem"
            rows={5}
            value={form.mensagem}
            onChange={onChange}
            placeholder="Conte o que você imaginou..."
          />
        </S.Field>

        <Button type="submit" variant="primary" size="lg" full disabled={loading}>
          {loading ? <LoadingSpinner size={16} /> : (<><Send size={16} style={{ marginRight: 8 }} />Enviar mensagem</>)}
        </Button>
        <S.Hint>
          Integração via Web3Forms (modo mock — configure a access key em <code>src/services/web3forms.ts</code>).
        </S.Hint>
      </S.Card>
    </S.Wrap>
  );
}
