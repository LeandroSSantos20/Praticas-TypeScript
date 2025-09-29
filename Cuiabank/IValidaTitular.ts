//interface
import { ComprovanteResidencia } from "./ComprovanteResidencia";
export interface IValidaTitular<T>{
    validaTitular(pessoa: T, comprovante: ComprovanteResidencia): boolean;
}