import { Link } from "react-router-dom";
import { Instagram, MessageCircle, Mail, MapPin } from "lucide-react";
import logo from "@/assets/images/logo.png";
import * as S from "./styles";

const INSTAGRAM = "personalizando.rm";
const WHATSAPP = "5562995068530";
const NOME_FANTASIA = "RM Personalizados e Utilidades";
const CNPJ = "43.606.765/0001-82";
const STORE_CEP = "75260-686";
const MAPS_QUERY = encodeURIComponent(`${STORE_CEP}, Senador Canedo - GO`);

export function Footer() {
  return (
    <S.Wrap>
      <S.Inner>
        <S.Col>
          <S.Brand>
            <img src={logo} alt="RM Personalizados" />
            <strong>RM Personalizados</strong>
          </S.Brand>
          <p>
            Presentes únicos feitos com carinho. Cestas, canecas, copos Stanley,
            fotos e porta-retratos personalizados para cada ocasião especial.
          </p>
          <S.Socials>
            <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <MessageCircle size={18} />
            </a>
          </S.Socials>
        </S.Col>

        <S.Col>
          <h4>Contato</h4>
          <p>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
              <MessageCircle size={14} style={{ display: "inline", marginRight: 6, verticalAlign: -2 }} />
              (62) 99506-8530
            </a>
          </p>
          <p>
            <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noreferrer">
              <Instagram size={14} style={{ display: "inline", marginRight: 6, verticalAlign: -2 }} />
              @{INSTAGRAM}
            </a>
          </p>
          <p>
            <Link to="/contato">
              <Mail size={14} style={{ display: "inline", marginRight: 6, verticalAlign: -2 }} />
              Formulário de contato
            </Link>
          </p>
          <p>
            <MapPin size={14} style={{ display: "inline", marginRight: 6, verticalAlign: -2 }} />
            CEP {STORE_CEP} — Senador Canedo/GO
          </p>
        </S.Col>

        <S.MapCol>
          <h4>Onde estamos</h4>
          <S.MapCard>
            <iframe
              title="Localização RM Personalizados"
              src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </S.MapCard>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`}
            target="_blank"
            rel="noreferrer"
          >
            Abrir no Google Maps →
          </a>
        </S.MapCol>
      </S.Inner>

      <S.Legal>
        <div>
          <strong>{NOME_FANTASIA}</strong>
          <span>CNPJ {CNPJ}</span>
        </div>
        <span>© {new Date().getFullYear()} — Feito com 🤎 para presentear.</span>
      </S.Legal>
    </S.Wrap>
  );
}
