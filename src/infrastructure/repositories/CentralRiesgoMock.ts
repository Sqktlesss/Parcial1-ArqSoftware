import { ICentralRiesgoRepository } from "../../domain/interfaces/ICentralRiesgoRepository";

export class CentralRiesgoMock implements ICentralRiesgoRepository {

  private data: Record<string, number> = {
    "123": 850,
    "456": 650,
    "789": 450
  };

  async obtenerPuntaje(tipoDoc: string, nroDoc: string): Promise<number> {
    return this.data[nroDoc] || 300;
  }
}