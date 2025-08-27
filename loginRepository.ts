import { Login } from "./login";

// "Banco de dados" em memória para estudo
const logins: Login[] = [];

export function adicionarLogin(login: Login): void {
  logins.push(login);
}

export function buscarLoginPorCpf(cpf: string): Login | undefined {
  return logins.find((l) => l.getCpf() === cpf);
}

export function autenticar(cpf: string, senha: string): boolean {
  const l = buscarLoginPorCpf(cpf);
  if (!l) return false;
  return l.getPassword() === senha;
}

// Utilitário para fins de demonstração/teste
export function listarLogins(): ReadonlyArray<Login> {
  return logins;
}
