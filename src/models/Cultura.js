import { adicionarDias } from "../utils/datas";
import CurvaHidrica from "./CurvaHidrica";

export default class Cultura {
  #id;
  #nome;
  #cicloDias;
  #tipoSolo;
  #icone;
  #curvaHidrica;

  constructor({ id, nome, cicloDias, tipoSolo, icone = "🌱", kc }) {
    if (new.target === Cultura) {
      throw new Error("Cultura é abstrata: use Graos, Hortalica ou Fruta.");
    }
    this.#id = id;
    this.#nome = nome;
    this.#cicloDias = cicloDias;
    this.#tipoSolo = tipoSolo;
    this.#icone = icone;
    // Composição: a curva de água é criada junto com a cultura e pertence a ela
    this.#curvaHidrica = kc ? new CurvaHidrica(kc, cicloDias) : null;
  }

  get id() { return this.#id; }
  get nome() { return this.#nome; }
  get cicloDias() { return this.#cicloDias; }
  get tipoSolo() { return this.#tipoSolo; }
  get icone() { return this.#icone; }
  get curvaHidrica() { return this.#curvaHidrica; }

  calcularDataColheita(dataPlantio) {
    return adicionarDias(dataPlantio, this.#cicloDias);
  }

  // Métodos abstratos: cada subclasse implementa do seu jeito (polimorfismo)
  getCategoria() {
    throw new Error("Método abstrato: implemente na subclasse.");
  }

  getDetalhe() {
    throw new Error("Método abstrato: implemente na subclasse.");
  }
}
