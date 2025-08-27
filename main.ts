import promptSync from "prompt-sync";
import { Login } from "./login";
import { adicionarLogin, autenticar, buscarLoginPorCpf, listarLogins, } from "./loginRepository";
import { deposito } from "./deposito";
import { adicionarDeposito, buscarDepositoPorData, listarDepositos } from "./depositoRepository";
import { Saque } from "./sacar";
import { adicionarSaque, listarSaques } from "./sacarRepository";
import { calcularSaldo } from "./saldoService";
const prompt = promptSync({ sigint: true });
let cpfLogado: string | null = null; // sessão simples em memória
 
function registrar() {
  console.log("=== Registrar ===");
  const cpf = prompt("CPF (11 dígitos): ");
  const senha = prompt("Senha (min 6 e pelo menos 1 número): ");
  const login = new Login(cpf, senha);
  if (!login.isCpfValido()) {
    console.log("CPF inválido.");
    return;
  }
  if (!login.isSenhaValida()) {
    console.log("Senha inválida.");
    return;
  }
  if (buscarLoginPorCpf(cpf)) {
    console.log("CPF já cadastrado.");
    return;
  }
  adicionarLogin(login);
  console.log("Registrado com sucesso!\n");
}

function loginFlow() {
  console.log("=== Login ===");
  const cpf = prompt("CPF: ");
  const senha = prompt("Senha: ");
  const ok = autenticar(cpf, senha);
  if (ok) {
    cpfLogado = cpf;
    console.log("Autenticado!");
  } else {
    console.log("CPF ou senha incorretos.");
  }
}

function listar() {
  console.log("=== Logins cadastrados (apenas CPF) ===");
  for (const l of listarLogins()) {
    console.log("-", l.getCpf());
}
}

function depositoFlow(){
    console.log("=== Depósito ===");
  if (!cpfLogado) { console.log("Faça login para realizar um depósito."); return; }
    const valor = parseFloat(prompt("Valor: "));
    const data = new Date(prompt("Data (YYYY-MM-DD): "));
  const dep = new deposito(cpfLogado, valor, data);
    adicionarDeposito(dep);
    console.log("Depósito adicionado com sucesso!\n");
}

// Retorna true se o CPF possui saldo suficiente para o valor solicitado
function temSaldoSuficiente(cpf: string, valorSolicitado: number): boolean {
  const saldo = calcularSaldo(cpf);
  return saldo >= valorSolicitado;
}

function saqueFlow(){
  console.log("=== Saque ===");
  if (!cpfLogado) { console.log("Faça login para realizar um saque."); return; }
  const valor = parseFloat(prompt("Valor: "));
  if (isNaN(valor) || valor <= 0) { console.log("Valor inválido."); return; }
  if (!temSaldoSuficiente(cpfLogado, valor)) {
    const saldoAtual = calcularSaldo(cpfLogado);
    console.log(`Saldo insuficiente. Saldo atual: R$ ${saldoAtual.toFixed(2)}`);
    return;
  }
  const data = new Date(prompt("Data (YYYY-MM-DD): "));
  const saque = new Saque(cpfLogado, valor, data);
  adicionarSaque(saque);
  console.log("Saque registrado com sucesso!\n");
  
}

function main() {
while (true) {
  console.log(`\n[${cpfLogado ? 'Logado: ' + cpfLogado : 'Não logado'}] 1) Registrar  2) Login  3) Listar CPFs  4) Depósito  5) Saque  6) Listar Movimentações  7) Saldo por CPF  8) Logout  0) Sair`);
    const op = prompt("> ");
    if (op === "1") registrar();
    else if (op === "2") loginFlow();
    else if (op === "3") listar();
    else if (op === "4") depositoFlow();
    else if (op === "5") saqueFlow();
    else if (op === "6") {
      console.log("=== Depósitos ===");
      for (const d of listarDepositos()) console.log("+", d.getCpf(), d.getValor(), d.getData().toISOString().slice(0,10));
      console.log("=== Saques ===");
      for (const s of listarSaques()) console.log("-", s.getCpf(), s.getValor(), s.getData().toISOString().slice(0,10));
    }
    else if (op === "7") {
      const cpf = cpfLogado ?? prompt("CPF: ");
      const saldo = calcularSaldo(cpf);
      console.log(`Saldo de ${cpf}: R$ ${saldo.toFixed(2)}`);
    }
    else if (op === "8") { cpfLogado = null; console.log("Logout efetuado."); }
    else if (op === "0") break;
  }
}



main();
