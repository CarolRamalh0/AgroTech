import { useEffect, useRef } from "react";
import $ from "jquery";

const DICAS = [
  {
    titulo: "Irrigue no início da manhã ou no fim da tarde",
    texto: "Com menos sol e vento, a água evapora menos e uma parte maior chega de fato à raiz.",
  },
  {
    titulo: "Troque a aspersão pelo gotejamento nas hortaliças",
    texto: "O gotejamento leva a água direto à raiz, com eficiência perto de 90%. Use o simulador acima para ver quantos metros cúbicos você economiza.",
  },
  {
    titulo: "Faça rotação de culturas",
    texto: "Alternar grãos com leguminosas, como o feijão, devolve nitrogênio ao solo e reduz o uso de adubo químico e o aparecimento de pragas.",
  },
  {
    titulo: "Mantenha o solo coberto (palhada)",
    texto: "A cobertura com palha segura a umidade, diminui a erosão e controla plantas daninhas sem herbicida.",
  },
  {
    titulo: "Capte e guarde água da chuva",
    texto: "Cisternas e pequenos açudes garantem água na estiagem e diminuem a retirada de rios e poços.",
  },
];

/**
 * Acordeão de dicas feito com jQuery dentro de um componente React.
 * O React cria o HTML; o jQuery cuida apenas da animação (slideUp/slideDown).
 * O useRef limita o jQuery a este componente e o retorno do useEffect
 * remove os eventos quando a página é trocada, evitando vazamento de memória.
 */
export default function DicasSustentaveis() {
  const raiz = useRef(null);

  useEffect(() => {
    const $raiz = $(raiz.current);
    $raiz.find(".acordeao__resposta").hide();

    $raiz.on("click", ".acordeao__pergunta", function () {
      const $pergunta = $(this);
      const aberta = $pergunta.attr("aria-expanded") === "true";

      // Fecha as outras dicas abertas
      $raiz.find(".acordeao__pergunta").not($pergunta).attr("aria-expanded", "false");
      $raiz.find(".acordeao__resposta").not($pergunta.next()).slideUp(200);

      $pergunta.attr("aria-expanded", String(!aberta));
      $pergunta.next(".acordeao__resposta").stop(true, true).slideToggle(250);
    });

    return () => $raiz.off("click");
  }, []);

  return (
    <div className="acordeao" ref={raiz}>
      {DICAS.map((dica) => (
        <div key={dica.titulo} className="acordeao__item">
          <button type="button" className="acordeao__pergunta" aria-expanded="false">
            {dica.titulo}
            <span className="acordeao__seta" aria-hidden="true">▾</span>
          </button>
          <div className="acordeao__resposta">
            <p>{dica.texto}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
