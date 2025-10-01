export abstract class Conta{
    private _agencia: number;
    private _conta: number;
    private _banco: number;
    private _saldo: number;

    constructor(agencia: number, conta: number, banco: number, saldo: number){
        this._agencia = agencia;
        this._conta = conta;
        this._banco = banco;
        this._saldo = saldo;
    }
    
    get agencia(): number{return this._agencia;}
    set agencia(agencia: number){this._agencia = agencia;}

    get conta(): number{return this._conta;}
    set conta(conta: number){ this._conta = conta;}

    get banco(): number{return this._banco;}
    set banco(conta: number){this._conta = conta;}

    //função para realizar depositos na conta
    depositar(valor: number): void{
        this._saldo += valor;
    }

    //função para realizar saques na conta
    saque(valor: number): void{
        if(valor > this._saldo){ //caso o valor solicitado seja maior que o disponível na conta, será retornado um erro
            throw new Error("Valor de saque indisponível");
        }
        this._saldo -= valor;
        console.log(`Seu saque no valor de ${valor} foi realizado com sucesso. ${this._saldo}\n`);
    }

    verSaldo(): void{
       console.log(`Seu saldo atual: R$${this._saldo}`);
    }

    get saldo(): number{
        return this._saldo;
    }

    set saldo(saldo: number){
        this._saldo = saldo;
    }
}