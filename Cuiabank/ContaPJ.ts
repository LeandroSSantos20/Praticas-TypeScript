import { Socios } from "./Socios";
import { Conta } from "./Conta";
import { IValidaTitular } from "./IValidaTitular";
import { ComprovanteResidencia } from "./ComprovanteResidencia";

export class ContaPJ extends Conta implements IValidaTitular<Socios>{
    private _socios: Socios[] = [];
    private _cnpj: string;

    constructor(agencia: number, conta: number, banco: number, socios: Socios[], saldo: number, cnpj: string){
        super(agencia, conta, banco, saldo);
        
        for(let i = 0; i < socios.length; i++){
            if(this.validaTitular(socios[i], socios[i].comprovanteResidencia)){
                throw new Error(`Comprovante de residência do sócio ${socios[i].nome} é inválido.`);
            }
        }
        this._socios = [];
        //Array.prototype.push.apply(this._socios, socios);
        this._socios.push(...socios);
        this._cnpj = cnpj;
    }

    public validaTitular(pessoa: Socios, comprovante: ComprovanteResidencia): boolean {
        if(pessoa.nome != comprovante.nomeTitula){
            return true;
        } else if(pessoa.endereco != comprovante.endereco){
            return true;
        }
        return false; 
    }
    
    get cnpj(): string{
        return this._cnpj;
    }
    set cnpj(cnpj: string){
        this._cnpj = cnpj;
    }
}