import { ContaPJ } from "./ContaPJ";
import { Socios } from "./Socios";

export class ContaCorrentePJ extends ContaPJ{
    private _limiteSaque: number;
    private _fatura: number;

    constructor(agencia: number, conta: number, banco: number, socios: Socios[], saldo: number, cnpj: string){
        super(agencia, conta, banco, socios, saldo, cnpj);
        this._limiteSaque = 1200; //1200 reais acima do valor em conta
        this._fatura = 0;
    }

    public depositar(valor: number): void {
        this.saldo += valor;

        if(this.saldo <= 0){
            this._fatura = this.saldo;
        }
        else if(this.saldo > 0){
            this._fatura = 0;
        }
    }

    //função para realizar saques na conta
    public saque(valor: number): void{
        let saquePermitido = this.saldo + this._limiteSaque;

        if(valor > saquePermitido){
            throw new Error("Valor de saque indisponível");
        } else if((-1*this.saldo) == this._limiteSaque){
            throw new Error("Você atingiu atingiu o limite de saque permitido");
        }

        if(this.saldo >= 0){
            this.saldo -= valor;
        }
        else{
            this.saldo += valor;
            if(this.saldo > 0){this.saldo *= -1;} // caso resulte em um valor positivo
        }
        if(this.saldo < 0){
            this._fatura = this.saldo;
        }
        console.log(`Seu saque no valor de ${valor} foi realizado com sucesso. ${this.saldo}\n`);
    }

    public verFatura(): number{
        return this._fatura;
    }
}


/*
Limite = 1200
Valor em conta = 200

1 - Saque permitido inicialmente = 1200 + 200;
2 - Saque = 1000
3 - Saldo em conta = -800
4 - Saque permitio no final = 1200 + (- 800); (ou seja, apenas 400);
 */