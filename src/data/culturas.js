import Graos from "../models/Graos";
import Hortalica from "../models/Hortalica";
import Fruta from "../models/Fruta";

// kc: coeficientes de cultura de referência (FAO-56), usados no cálculo de água
export const CULTURAS = [
  new Graos({ id: "soja", nome: "Soja", cicloDias: 120, tipoSolo: "Argiloso", icone: "🌱", produtividadeKgHa: 3500, kc: { kcInicial: 0.40, kcPico: 1.15, kcFinal: 0.50 } }),
  new Graos({ id: "milho", nome: "Milho", cicloDias: 150, tipoSolo: "Argiloso", icone: "🌽", produtividadeKgHa: 6000, kc: { kcInicial: 0.30, kcPico: 1.20, kcFinal: 0.35 } }),
  new Graos({ id: "arroz", nome: "Arroz", cicloDias: 130, tipoSolo: "Argiloso e úmido", icone: "🌾", produtividadeKgHa: 7000, kc: { kcInicial: 1.05, kcPico: 1.20, kcFinal: 0.90 } }),
  new Graos({ id: "feijao", nome: "Feijão", cicloDias: 90, tipoSolo: "Areno-argiloso", icone: "🫘", produtividadeKgHa: 1500, kc: { kcInicial: 0.40, kcPico: 1.15, kcFinal: 0.35 } }),
  new Hortalica({ id: "alface", nome: "Alface", cicloDias: 45, tipoSolo: "Rico em matéria orgânica", icone: "🥬", espacamentoCm: 30, kc: { kcInicial: 0.70, kcPico: 1.00, kcFinal: 0.95 } }),
  new Hortalica({ id: "tomate", nome: "Tomate", cicloDias: 110, tipoSolo: "Areno-argiloso", icone: "🍅", espacamentoCm: 50, kc: { kcInicial: 0.60, kcPico: 1.15, kcFinal: 0.80 } }),
  new Hortalica({ id: "cenoura", nome: "Cenoura", cicloDias: 100, tipoSolo: "Arenoso", icone: "🥕", espacamentoCm: 5, kc: { kcInicial: 0.70, kcPico: 1.05, kcFinal: 0.95 } }),
  new Fruta({ id: "morango", nome: "Morango", cicloDias: 80, tipoSolo: "Areno-argiloso", icone: "🍓", pesoMedioG: 20, kc: { kcInicial: 0.40, kcPico: 0.85, kcFinal: 0.75 } }),
  new Fruta({ id: "melancia", nome: "Melancia", cicloDias: 90, tipoSolo: "Arenoso", icone: "🍉", pesoMedioG: 8000, kc: { kcInicial: 0.40, kcPico: 1.00, kcFinal: 0.75 } }),
];

export function buscarCultura(id) {
  return CULTURAS.find((cultura) => cultura.id === id) ?? null;
}
