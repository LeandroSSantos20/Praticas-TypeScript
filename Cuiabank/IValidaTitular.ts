//interface
import { ComprovanteResidencia } from "./ComprovanteResidencia";
import { Pessoa } from "./Pessoa";

export interface IValidaTitular{
    validaTitular(pessoa: Pessoa, comprovante: ComprovanteResidencia): boolean;
}