import { totalDepositos } from "./depositoRepository";
import { totalSaques } from "./sacarRepository";

export function calcularSaldo(cpf: string): number {
  return totalDepositos(cpf) - totalSaques(cpf);
}
