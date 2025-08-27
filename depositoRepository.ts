import { deposito } from "./deposito";

// "Banco de dados" em memória para estudo
const depositos: deposito[] = [];

export function adicionarDeposito(dep: deposito): void {
  depositos.push(dep);
}

export function buscarDepositoPorData(data: Date): deposito | undefined {
  return depositos.find((d) => d.getData().getTime() === data.getTime());
}

export function listarDepositos(cpf?: string): ReadonlyArray<deposito> {
  if (!cpf) return depositos;
  return depositos.filter(d => d.getCpf() === cpf);
}

export function totalDepositos(cpf: string): number {
  return listarDepositos(cpf).reduce((sum, d) => sum + d.getValor(), 0);
}
