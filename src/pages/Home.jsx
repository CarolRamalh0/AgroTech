import { Link } from "react-router-dom";
import { SITE } from "../data/siteConfig";
import { getYouTubeId } from "../utils/youtube";

const FUNCIONALIDADES = [
  {
    icone: "🌾",
    titulo: "Catálogo de Culturas",
    texto: "Consulte o ciclo, o tipo e o solo ideal das principais culturas.",
    link: "/culturas",
  },
  {
    icone: "📋",
    titulo: "Gestão de Plantações",
    texto: "Cadastre plantios, acompanhe o status e saiba quando colher.",
    link: "/plantacoes",
  },
  {
    icone: "💧",
    titulo: "Água e Sustentabilidade",
    texto: "Calcule a água de cada plantação no ciclo e economize na irrigação.",
    link: "/sustentabilidade",
    destaque: true,
  },
];

// Storytelling: problema → virada → resultado
const HISTORIA = [
  {
    etapa: "O problema",
    texto:
      "Seu João cuida de 50 hectares em Viamão (RS). As datas de plantio ficavam num caderno, a colheita às vezes passava do ponto e a conta de água e energia da irrigação só crescia.",
  },
  {
    etapa: "A virada",
    texto:
      "Com o Agrotech, ele cadastra cada plantação, vê o status e o dia da colheita e descobre quanta água cada cultura vai pedir até o fim do ciclo.",
  },
  {
    etapa: "O resultado",
    texto:
      "Ao comparar sistemas no simulador, ele vê quantos metros cúbicos deixaria de captar trocando a aspersão pelo gotejamento: menos desperdício, mais lucro e mais água no rio.",
  },
];

export default function Home() {
  const videoId = getYouTubeId(SITE.videoUrl);

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{SITE.slogan}</h1>
          <p>
            O Agrotech ajuda pequenos produtores a organizar suas plantações,
            planejar a colheita e usar a água com responsabilidade.
          </p>
          <div className="hero__acoes">
            <Link to="/plantacoes" className="botao">
              Começar agora
            </Link>
            {videoId && (
              <a href="#pitch" className="botao botao--contorno">
                ▶ Assistir ao pitch
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="container secao">
        <h2>Funcionalidades</h2>
        <div className="grade">
          {FUNCIONALIDADES.map((f) => (
            <Link key={f.link} to={f.link} className="card card--link">
              {f.destaque && <span className="selo">Nova na Fase 7</span>}
              <span className="card__icone" aria-hidden="true">{f.icone}</span>
              <h3>{f.titulo}</h3>
              <p className="texto-suave">{f.texto}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="historia">
        <div className="container secao">
          <h2>A história do Seu João</h2>
          <ol className="linha-tempo">
            {HISTORIA.map((parte, i) => (
              <li key={parte.etapa} className="linha-tempo__item">
                <span className="linha-tempo__numero" aria-hidden="true">{i + 1}</span>
                <h3>{parte.etapa}</h3>
                <p>{parte.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container secao" id="pitch">
        <h2>Pitch do projeto</h2>
        {videoId ? (
          <>
            <div className="video">
              <iframe
                src={`https://www.youtube.com/embed/${videoId}`}
                title="Pitch do projeto Agrotech"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="video__link">
              Link do vídeo:{" "}
              <a href={SITE.videoUrl} target="_blank" rel="noreferrer">
                {SITE.videoUrl}
              </a>
            </p>
          </>
        ) : (
          <div className="card video--vazio">
            <p>O vídeo de apresentação será publicado em breve.</p>
          </div>
        )}
      </section>
    </>
  );
}
