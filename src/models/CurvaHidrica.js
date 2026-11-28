import { integrarTrapezios } from "../utils/integral";

/**
 * Curva de consumo de água de uma cultura ao longo do ciclo (método FAO-56).
 *
 * O coeficiente de cultura Kc(t) muda conforme a planta cresce:
 *   inicial (constante) → desenvolvimento (sobe) → intermediária (pico) → final (desce)
 *
 * Consumo diário da planta:  ETc(t) = ETo · Kc(t)   (mm/dia)
 * Consumo no ciclo inteiro:  ∫ ETo · Kc(t) dt       (mm)
 * 1 mm em 1 hectare = 10 m³ de água.
 */
export default class CurvaHidrica {
  #kcInicial;
  #kcPico;
  #kcFinal;
  #fases; // proporção do ciclo em cada fase [inicial, desenvolvimento, pico, final]
  #cicloDias;

  constructor({ kcInicial, kcPico, kcFinal, fases = [0.2, 0.3, 0.3, 0.2] }, cicloDias) {
    const somaFases = fases.reduce((a, b) => a + b, 0);
    if (Math.abs(somaFases - 1) > 0.001) {
      throw new Error("As fases da curva hídrica devem somar 100% do ciclo.");
    }
    this.#kcInicial = kcInicial;
    this.#kcPico = kcPico;
    this.#kcFinal = kcFinal;
    this.#fases = fases;
    this.#cicloDias = cicloDias;
  }

  get kcInicial() { return this.#kcInicial; }
  get kcPico() { return this.#kcPico; }
  get kcFinal() { return this.#kcFinal; }
  get cicloDias() { return this.#cicloDias; }

  /** Dias em que cada fase termina, ex.: [24, 60, 96, 120] para um ciclo de 120 dias */
  getLimitesFases() {
    let acumulado = 0;
    return this.#fases.map((fracao) => (acumulado += fracao * this.#cicloDias));
  }

  /** Kc no dia t do ciclo (função contínua por partes) */
  getKc(t) {
    const [f1, f2, f3, f4] = this.getLimitesFases();
    if (t <= 0) return this.#kcInicial;
    if (t <= f1) return this.#kcInicial;
    if (t <= f2) return this.#kcInicial + ((this.#kcPico - this.#kcInicial) * (t - f1)) / (f2 - f1);
    if (t <= f3) return this.#kcPico;
    if (t <= f4) return this.#kcPico + ((this.#kcFinal - this.#kcPico) * (t - f3)) / (f4 - f3);
    return this.#kcFinal;
  }

  /** Consumo da planta no dia t (mm/dia) */
  getConsumoDiario(t, eto) {
    return eto * this.getKc(t);
  }

  /** ∫[inicio, fim] ETo·Kc(t) dt  → lâmina de água em mm (regra dos trapézios) */
  calcularLamina(eto, inicio = 0, fim = this.#cicloDias) {
    const a = Math.max(0, inicio);
    const b = Math.min(this.#cicloDias, fim);
    return integrarTrapezios((t) => this.getConsumoDiario(t, eto), a, b, 400);
  }

  /**
   * Mesma integral resolvida de forma exata (soma das áreas de retângulos e
   * trapézios de cada fase). Serve para conferir o resultado numérico.
   */
  calcularLaminaExata(eto) {
    const [f1, f2, f3, f4] = this.getLimitesFases();
    const area =
      this.#kcInicial * f1 +
      ((this.#kcInicial + this.#kcPico) / 2) * (f2 - f1) +
      this.#kcPico * (f3 - f2) +
      ((this.#kcPico + this.#kcFinal) / 2) * (f4 - f3);
    return eto * area;
  }
}
