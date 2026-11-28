/**
 * Sistema de irrigação: nenhum sistema entrega 100% da água para a planta.
 * Parte se perde por evaporação, vento ou escoamento. A eficiência diz
 * quanto da água captada realmente chega à raiz.
 */
export default class SistemaIrrigacao {
  #id;
  #nome;
  #eficiencia;
  #descricao;

  constructor({ id, nome, eficiencia, descricao }) {
    if (!(eficiencia > 0 && eficiencia <= 1)) {
      throw new Error("A eficiência deve estar entre 0 e 100%.");
    }
    this.#id = id;
    this.#nome = nome;
    this.#eficiencia = eficiencia;
    this.#descricao = descricao;
  }

  get id() { return this.#id; }
  get nome() { return this.#nome; }
  get eficiencia() { return this.#eficiencia; }
  get descricao() { return this.#descricao; }

  /** Água que precisa ser captada para a planta receber a necessidade líquida */
  calcularAguaCaptada(necessidadeM3) {
    return necessidadeM3 / this.#eficiencia;
  }
}

export const SISTEMAS = [
  new SistemaIrrigacao({ id: "gotejamento", nome: "Gotejamento", eficiencia: 0.9, descricao: "Água direto na raiz, gota a gota." }),
  new SistemaIrrigacao({ id: "aspersao", nome: "Aspersão", eficiencia: 0.75, descricao: "Simula chuva; perde água com vento e sol." }),
  new SistemaIrrigacao({ id: "sulco", nome: "Sulco (superfície)", eficiencia: 0.5, descricao: "Água corre pelo solo; maior desperdício." }),
];

export function buscarSistema(id) {
  return SISTEMAS.find((s) => s.id === id) ?? SISTEMAS[0];
}
