import { Saque } from "./sacar";

const saques: Saque[] = [];

export function adicionarSaque(saque: Saque): void {
  saques.push(saque);
}

export function listarSaques(cpf?: string): ReadonlyArray<Saque> {
  if (!cpf) return saques;
  return saques.filter(s => s.getCpf() === cpf);
}

export function buscarSaquePorData(data: Date): Saque | undefined {
  return saques.find((s) => s.getData().getTime() === data.getTime());
}

export function totalSaques(cpf: string): number {
  return listarSaques(cpf).reduce((sum, s) => sum + s.getValor(), 0);
}
