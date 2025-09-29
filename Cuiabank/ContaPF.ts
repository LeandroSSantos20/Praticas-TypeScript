import { Pessoa } from "./Pessoa";
import { IValidaTitular } from "./IValidaTitular";
import { Conta } from "./Conta";
import { ComprovanteResidencia } from "./ComprovanteResidencia";

export class ContaPessoaFisica extends Conta implements IValidaTitular<Pessoa>{
    private _usuario: Pessoa;
    
    constructor(agencia: number, conta: number, banco: number, saldo: number, usuario: Pessoa){
        super(agencia, conta, banco, saldo);
        
        if(this.validaTitular(usuario, usuario.comprovanteResidencia)){
            throw new Error("Comprovante de residência inválido.");
        }
        this._usuario = usuario;
    }
    
    public validaTitular(pessoa: Pessoa, comprovante: ComprovanteResidencia): boolean {
        if(pessoa.nome != comprovante.nomeTitula){
            return true;
        } else if(pessoa.endereco != comprovante.endereco){
            return true;
        }
        return false; 
    }

    get usuario(): Pessoa{
        return this._usuario;
    }
    set usuario(usuario: Pessoa){
        this._usuario = usuario;
    }
}