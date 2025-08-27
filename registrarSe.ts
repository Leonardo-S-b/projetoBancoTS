export class RegistrarSe {
    constructor(
        private readonly cpf: string,
        private readonly nome: string,
        private readonly email: string,
        private readonly senha: string
    ) {}

    public getCpf(): string {
        return this.cpf;
    }
    public isCpfValido(): boolean {
        return /^\d{11}$/.test(this.cpf); // Verifica se o CPF tem 11 dígitos
    }

    public getNome(): string {
        return this.nome;
    }

    public getEmail(): string {
        return this.email;
    }

    public getSenha(): string {
        if (this.senha.length < 6) {
            return this.senha;
        }
        return "";
    }

    public isConfirmarSenha(senha: string): boolean {
      if (this.senha === senha){
        
        
        return true;
      }
      return false;
    }
}