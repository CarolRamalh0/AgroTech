const LARGURA = 320;
const ALTURA = 150;
const MARGEM = { topo: 22, direita: 10, base: 26, esquerda: 34 };

/**
 * Desenha a curva ETc(t) = ETo · Kc(t). A área sob a curva é a integral,
 * ou seja, a água que a plantação precisa. A parte verde-escura é a água
 * já consumida até hoje; a parte clara é o que ainda falta.
 */
export default function GraficoHidrico({ curva, eto, diaAtual }) {
  const ciclo = curva.cicloDias;
  const yMax = Math.ceil(eto * 1.25 * 2) / 2; // folga acima do pico (Kc máx. ≈ 1,2)
  const larguraUtil = LARGURA - MARGEM.esquerda - MARGEM.direita;
  const alturaUtil = ALTURA - MARGEM.topo - MARGEM.base;

  const x = (dia) => MARGEM.esquerda + (dia / ciclo) * larguraUtil;
  const y = (valor) => MARGEM.topo + alturaUtil - (valor / yMax) * alturaUtil;
  const base = y(0);

  const pontos = [];
  for (let dia = 0; dia <= ciclo; dia++) {
    pontos.push([dia, curva.getConsumoDiario(dia, eto)]);
  }

  const linha = pontos.map(([d, v], i) => `${i ? "L" : "M"}${x(d).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = (ate) => {
    const trecho = pontos.filter(([d]) => d <= ate);
    if (trecho.length < 2) return "";
    const ultimo = trecho[trecho.length - 1][0];
    return `M${x(0)},${base} ` +
      trecho.map(([d, v]) => `L${x(d).toFixed(1)},${y(v).toFixed(1)}`).join(" ") +
      ` L${x(ultimo).toFixed(1)},${base} Z`;
  };

  const marcasY = [0, yMax / 2, yMax];

  return (
    <svg
      className="grafico-hidrico"
      viewBox={`0 0 ${LARGURA} ${ALTURA}`}
      role="img"
      aria-label={`Consumo de água por dia ao longo de ${ciclo} dias de ciclo`}
    >
      {marcasY.map((v) => (
        <g key={v}>
          <line x1={MARGEM.esquerda} x2={LARGURA - MARGEM.direita} y1={y(v)} y2={y(v)} className="grafico__grade" />
          <text x={MARGEM.esquerda - 6} y={y(v) + 3} className="grafico__rotulo" textAnchor="end">
            {v.toLocaleString("pt-BR")}
          </text>
        </g>
      ))}

      <path d={area(ciclo)} className="grafico__area-total" />
      <path d={area(diaAtual)} className="grafico__area-consumida" />
      <path d={linha} className="grafico__linha" />

      {diaAtual > 0 && diaAtual < ciclo && (
        <line x1={x(diaAtual)} x2={x(diaAtual)} y1={MARGEM.topo} y2={base} className="grafico__hoje" />
      )}

      <text x={x(0)} y={ALTURA - 8} className="grafico__rotulo">dia 0</text>
      <text x={x(ciclo)} y={ALTURA - 8} className="grafico__rotulo" textAnchor="end">dia {ciclo}</text>
      <text x={MARGEM.esquerda - 30} y={9} className="grafico__rotulo">mm/dia</text>
    </svg>
  );
}
