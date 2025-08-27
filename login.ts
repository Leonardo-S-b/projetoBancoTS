// Classe responsável por representar o login de um usuário
export class Login {
    // O construtor recebe o CPF e a senha, ambos privados e imutáveis (readonly)
    constructor(
        private readonly cpf: string,
        private readonly password: string
    ) {}

    // Retorna o CPF armazenado
    public getCpf(): string {
        return this.cpf;
    }

    // Retorna a senha armazenada
    public getPassword(): string {
        return this.password;
    }

    /**
     * Verifica se o CPF é válido (11 dígitos numéricos)
     * Retorna true se for válido, false caso contrário
     */
    public isCpfValido(): boolean {
        return this.validarCpf(this.cpf);
    }

    /**
     * Verifica se a senha é válida
     * Critérios: mínimo 6 caracteres e pelo menos um número
     * Retorna true se for válida, false caso contrário
     */
    public isSenhaValida(): boolean {
        return this.validarSenha(this.password);
    }

    // Método privado que valida o CPF usando expressão regular
    // ^ indica início da string, \d{11} exige 11 dígitos, $ indica fim da string
    private validarCpf(cpf: string): boolean {
        return /^\d{11}$/.test(cpf);
    }

    // Método privado que valida a senha
    // Primeiro verifica se tem pelo menos 6 caracteres
    // Depois verifica se contém pelo menos um número usando /\d/
    // O ! inverte o resultado: se não tiver número, retorna false
    private validarSenha(senha: string): boolean {
        if (senha.length < 6) return false; // Senha deve ter pelo menos 6 caracteres
        if (!/\d/.test(senha)) return false; // Senha deve conter pelo menos um número
        return true; // Senha válida
    }
}