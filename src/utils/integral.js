/**
 * Integral definida numérica pela regra dos trapézios.
 *
 *   ∫[a,b] f(t) dt ≈ h · [ f(a)/2 + f(a+h) + … + f(b−h) + f(b)/2 ],  h = (b − a) / n
 *
 * Divide o intervalo em n fatias e soma a área de cada trapézio.
 */
export function integrarTrapezios(f, a, b, n = 200) {
  if (b <= a) return 0;
  const h = (b - a) / n;
  let soma = (f(a) + f(b)) / 2;
  for (let i = 1; i < n; i++) {
    soma += f(a + i * h);
  }
  return soma * h;
}
