export class ComprovanteResidencia{
    private _nomeTitular: string;
    private _endereco: string;
    private _codigoEmissora: number;
    private _dataValidade: Date;

    constructor(nome: string, endereco: string, codigoEmissora: number, dataValidade: Date){
        this._nomeTitular = nome;
        this._endereco = endereco;
        this._codigoEmissora = codigoEmissora;
        this._dataValidade = dataValidade;
    }

    get nomeTitular(): string{
        return this._nomeTitular;
    }

    set nomeTitula(nome: string){
        this._nomeTitular = nome;
    }

    get endereco(): string{
        return this._endereco;
    }

    set endereco(endereco: string){
        this._endereco = endereco;
    }

    get codigoEmissora(): number{
        return this._codigoEmissora;
    }
    
    set codigoEmissora(codigo: number){
        this._codigoEmissora = codigo;
    }

    get dataValidade(): Date{
        return this._dataValidade;
    }
}