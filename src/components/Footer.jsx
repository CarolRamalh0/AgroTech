import { SITE } from "../data/siteConfig";

const ANO = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {ANO} {SITE.nome} · Projeto acadêmico PBL · Fase 7</p>
      </div>
    </footer>
  );
}
