import { Pessoa } from "./Pessoa";
import { ComprovanteResidencia } from "./ComprovanteResidencia";

export class Socios extends Pessoa{
    private _funcao: string;
    constructor(nome: string, cpf: number, cnh: string, endereco:string, telefone: number, email: string, comprovante: ComprovanteResidencia, funcao: string){
        super(nome, cpf, cnh, endereco, telefone, email, comprovante);
        this._funcao = funcao;
    }
    
    get funcao (): string{
        return this._funcao;
    }
    set funcao(funcao: string){
        this._funcao = funcao;
    }
}