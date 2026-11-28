import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import DicasSustentaveis from "../components/DicasSustentaveis";
import GraficoHidrico from "../components/GraficoHidrico";
import { useProdutor } from "../hooks/useProdutor";
import { SISTEMAS, buscarSistema } from "../models/SistemaIrrigacao";
import { hojeISO } from "../utils/datas";

const m3 = (valor) => `${Math.round(valor).toLocaleString("pt-BR")} m³`;
const mm = (valor) => `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mm`;

export default function Sustentabilidade() {
  const { produtor, propriedade } = useProdutor();
  const [eto, setEto] = useState(4);
  const [sistemaId, setSistemaId] = useState("aspersao");
  const sistema = buscarSistema(sistemaId);

  // Só entram no cálculo as plantações que ainda vão consumir água
  const analises = useMemo(
    () =>
      propriedade.plantacoes
        .filter((p) => p.estaAtiva())
        .map((plantacao) => ({ plantacao, agua: plantacao.calcularNecessidadeHidrica(eto) })),
    [propriedade, eto]
  );

  const restanteLiquido = analises.reduce((soma, a) => soma + a.agua.volumeRestanteM3, 0);
  const captada = sistema.calcularAguaCaptada(restanteLiquido);
  const comparado = sistemaId === "gotejamento" ? buscarSistema("aspersao") : buscarSistema("gotejamento");
  const diferenca = comparado.calcularAguaCaptada(restanteLiquido) - captada;

  const indicadores = [
    { rotulo: "Água que as plantas ainda precisam", valor: m3(restanteLiquido) },
    { rotulo: `Água a captar com ${sistema.nome.toLowerCase()}`, valor: m3(captada) },
    {
      rotulo:
        diferenca < 0
          ? `Economia se trocar por ${comparado.nome.toLowerCase()}`
          : `A mais se usasse ${comparado.nome.toLowerCase()}`,
      valor: m3(Math.abs(diferenca)),
    },
    {
      rotulo: "Piscinas olímpicas (2.500 m³ cada)",
      valor: (captada / 2500).toLocaleString("pt-BR", { maximumFractionDigits: 1 }),
    },
  ];

  function exportarRelatorio() {
    const relatorio = {
      geradoEm: hojeISO(),
      produtor: produtor.nome,
      propriedade: propriedade.nome,
      etoMmDia: eto,
      sistema: { nome: sistema.nome, eficiencia: sistema.eficiencia },
      plantacoes: analises.map(({ plantacao, agua }) => {
        const curva = plantacao.cultura.curvaHidrica;
        return {
          cultura: plantacao.cultura.nome,
          areaHectares: plantacao.areaHectares,
          cicloDias: curva.cicloDias,
          diaAtual: agua.diaAtual,
          kc: { inicial: curva.kcInicial, pico: curva.kcPico, final: curva.kcFinal },
          limitesFases: curva.getLimitesFases(),
          volumeTotalM3: Math.round(agua.volumeTotalM3 * 10) / 10,
          volumeRestanteM3: Math.round(agua.volumeRestanteM3 * 10) / 10,
        };
      }),
    };
    const blob = new Blob([JSON.stringify(relatorio, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `agrotech-relatorio-hidrico-${relatorio.geradoEm}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="container secao">
      <div className="cabecalho-pagina">
        <div>
          <span className="selo selo--estatico">Nova na Fase 7</span>
          <h1>Água e Sustentabilidade</h1>
          <p className="texto-suave">
            Descubra quanta água cada plantação precisa no ciclo inteiro, quanto já usou e
            quanto você economiza escolhendo um sistema de irrigação mais eficiente.
          </p>
        </div>
        {analises.length > 0 && (
          <button className="botao botao--secundario" onClick={exportarRelatorio}>
            ⬇ Exportar relatório
          </button>
        )}
      </div>

      <div className="card simulador">
        <div className="simulador__campo">
          <label htmlFor="eto">
            Evaporação do dia (ETo): <strong>{eto.toLocaleString("pt-BR")} mm/dia</strong>
          </label>
          <input
            id="eto"
            type="range"
            min="2"
            max="7"
            step="0.5"
            value={eto}
            onChange={(e) => setEto(Number(e.target.value))}
          />
          <small className="texto-suave">
            Dias frios e nublados ficam perto de 2 mm; dias quentes de verão, de 6 a 7 mm.
          </small>
        </div>

        <fieldset className="simulador__campo">
          <legend>Sistema de irrigação</legend>
          <div className="chips">
            {SISTEMAS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`chip ${sistemaId === s.id ? "chip--ativo" : ""}`}
                aria-pressed={sistemaId === s.id}
                onClick={() => setSistemaId(s.id)}
              >
                {s.nome} · {Math.round(s.eficiencia * 100)}%
              </button>
            ))}
          </div>
          <small className="texto-suave">{sistema.descricao}</small>
        </fieldset>
      </div>

      {analises.length > 0 ? (
        <>
          <div className="resumo">
            <div className="indicadores">
              {indicadores.map((item) => (
                <div key={item.rotulo} className="indicador">
                  <span className="indicador__valor">{item.valor}</span>
                  <span className="indicador__rotulo">{item.rotulo}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grade grade--larga">
            {analises.map(({ plantacao, agua }) => {
              const curva = plantacao.cultura.curvaHidrica;
              const exata = curva.calcularLaminaExata(eto);
              return (
                <article key={plantacao.id} className="card">
                  <div className="cultura__topo">
                    <h3>
                      <span aria-hidden="true">{plantacao.cultura.icone}</span> {plantacao.cultura.nome}
                    </h3>
                    <span className="badge">{plantacao.areaHectares.toLocaleString("pt-BR")} ha</span>
                  </div>

                  <GraficoHidrico curva={curva} eto={eto} diaAtual={agua.diaAtual} />
                  <p className="legenda-grafico texto-suave">
                    <span className="legenda__cor legenda__cor--consumida" /> já consumida
                    <span className="legenda__cor legenda__cor--restante" /> falta até a colheita
                  </p>

                  <ul className="info-lista">
                    <li><strong>Ciclo completo:</strong> {m3(agua.volumeTotalM3)} ({mm(agua.laminaTotalMm)})</li>
                    <li><strong>Já consumida:</strong> {m3(agua.volumeConsumidoM3)} · dia {agua.diaAtual} de {curva.cicloDias}</li>
                    <li><strong>Ainda falta:</strong> {m3(agua.volumeRestanteM3)}</li>
                  </ul>

                  <details className="calculo">
                    <summary>Ver o cálculo</summary>
                    <p>
                      Água no ciclo = ∫<sub>0</sub><sup>{curva.cicloDias}</sup> ETo · Kc(t) dt
                    </p>
                    <p>
                      Kc: {curva.kcInicial.toLocaleString("pt-BR")} (início) →{" "}
                      {curva.kcPico.toLocaleString("pt-BR")} (pico) →{" "}
                      {curva.kcFinal.toLocaleString("pt-BR")} (final)
                    </p>
                    <p>
                      Regra dos trapézios: <strong>{mm(agua.laminaTotalMm)}</strong> · cálculo
                      exato por áreas: <strong>{mm(exata)}</strong>
                    </p>
                    <p>
                      {mm(agua.laminaTotalMm)} × 10 × {plantacao.areaHectares.toLocaleString("pt-BR")} ha ={" "}
                      {m3(agua.volumeTotalM3)}
                    </p>
                  </details>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <p className="vazio">
          Nenhuma plantação ativa. <Link to="/plantacoes">Cadastre uma plantação</Link> para
          calcular a necessidade de água.
        </p>
      )}

      <div className="secao">
        <h2>Dicas de manejo sustentável</h2>
        <DicasSustentaveis />
      </div>

      <p className="dica texto-suave">
        Valores de referência do método FAO-56. Não substituem a orientação de um agrônomo:
        a chuva do período e o tipo de solo mudam a necessidade real de irrigação.
      </p>
    </section>
  );
}
