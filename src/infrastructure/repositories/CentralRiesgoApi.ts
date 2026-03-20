import { ICentralRiesgoRepository } from "../../domain/interfaces/ICentralRiesgoRepository";

export class CentralRiesgoApi implements ICentralRiesgoRepository {
  async obtenerPuntaje(tipoDoc: string, nroDoc: string): Promise<number> {
    return 563; 
  }
}