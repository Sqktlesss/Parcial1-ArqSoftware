export interface ICentralRiesgoRepository {
  obtenerPuntaje(tipoDoc: string, nroDoc: string): Promise<number>;
}