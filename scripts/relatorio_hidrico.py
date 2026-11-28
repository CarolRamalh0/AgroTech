"""
Agrotech · Relatório hídrico em Python

Lê o arquivo JSON exportado na página "Água e Sustentabilidade" do site,
recalcula a integral da curva de consumo de água de cada plantação e
imprime um relatório no terminal.

Uso:
    python scripts/relatorio_hidrico.py agrotech-relatorio-hidrico-AAAA-MM-DD.json
"""
import json
import sys


def kc(t, kc_ini, kc_pico, kc_fim, limites):
    """Coeficiente de cultura no dia t (função por partes, método FAO-56)."""
    f1, f2, f3, f4 = limites
    if t <= f1:
        return kc_ini
    if t <= f2:
        return kc_ini + (kc_pico - kc_ini) * (t - f1) / (f2 - f1)
    if t <= f3:
        return kc_pico
    if t <= f4:
        return kc_pico + (kc_fim - kc_pico) * (t - f3) / (f4 - f3)
    return kc_fim


def integrar_trapezios(f, a, b, n=400):
    """Integral definida de f entre a e b pela regra dos trapézios."""
    if b <= a:
        return 0.0
    h = (b - a) / n
    soma = (f(a) + f(b)) / 2
    for i in range(1, n):
        soma += f(a + i * h)
    return soma * h


def main(caminho):
    with open(caminho, encoding="utf-8") as arquivo:
        dados = json.load(arquivo)

    eto = dados["etoMmDia"]
    eficiencia = dados["sistema"]["eficiencia"]

    print(f"Relatório hídrico · {dados['propriedade']} ({dados['produtor']})")
    print(f"ETo: {eto} mm/dia · Sistema: {dados['sistema']['nome']} ({eficiencia:.0%})\n")
    print(f"{'Cultura':<12}{'Área (ha)':>10}{'Ciclo (m³)':>14}{'Falta (m³)':>14}{'Captar (m³)':>14}")

    total_captar = 0.0
    for p in dados["plantacoes"]:
        k = p["kc"]

        def etc(t):
            return eto * kc(t, k["inicial"], k["pico"], k["final"], p["limitesFases"])

        lamina_total = integrar_trapezios(etc, 0, p["cicloDias"])
        lamina_usada = integrar_trapezios(etc, 0, p["diaAtual"])
        total_m3 = lamina_total * 10 * p["areaHectares"]
        falta_m3 = (lamina_total - lamina_usada) * 10 * p["areaHectares"]
        captar_m3 = falta_m3 / eficiencia
        total_captar += captar_m3

        confere = "ok" if abs(total_m3 - p["volumeTotalM3"]) < 1 else "DIFERENTE do site"
        print(f"{p['cultura']:<12}{p['areaHectares']:>10.1f}{total_m3:>14.0f}{falta_m3:>14.0f}{captar_m3:>14.0f}  [{confere}]")

    print(f"\nTotal a captar até a colheita: {total_captar:,.0f} m³".replace(",", "."))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)
    main(sys.argv[1])
