import { ComprovanteResidencia } from "./ComprovanteResidencia";

export class Pessoa{
    private _nome: string;
    private _cpf: number;
    private _cnh: string;
    private _endereco: string;
    private _telefone: number;
    private _email: string;
    private _comprovanteResidencia: ComprovanteResidencia;

    constructor(nome: string, cpf: number, cnh: string, endereco:string, telefone: number, email: string, comprovante: ComprovanteResidencia){
        this._nome = nome;
        this._cpf = cpf;
        this._cnh = cnh;
        this._endereco = endereco;
        this._telefone = telefone;
        this._email = email;
        this._comprovanteResidencia = comprovante;
    }

    get nome(): string{return this._nome;}
    set nome(nome: string){this._nome = nome;}

    get cpf(): number{return this._cpf;}
    set cpf(cpf: number){this._cpf = cpf;}

    get cnh(): string{return this._cnh;}
    set cnh(cnh: string){this._cnh = cnh;}

    get endereco(): string{return this._endereco;}
    set endereco(endereco: string){this._endereco = endereco;}

    get telefone(): number{ return this._telefone;}
    set telefone(telefone: number){this._telefone = telefone;}

    get email(): string{return this._email;}
    set email(email: string){this._email = email}

    get comprovanteResidencia(): ComprovanteResidencia{return this._comprovanteResidencia}
    set comprovateResidencia(comprovate: ComprovanteResidencia){ this._comprovanteResidencia = comprovate}
}