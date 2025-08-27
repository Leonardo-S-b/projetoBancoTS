export class deposito{
    constructor(
        private readonly cpf: string,
        private readonly valor: number,
        private readonly data: Date
    ) {}

    public getCpf(): string {
        return this.cpf;
    }

    public getValor(): number {
        return this.valor;
    }

    public getData(): Date {
        return this.data;
    }
}