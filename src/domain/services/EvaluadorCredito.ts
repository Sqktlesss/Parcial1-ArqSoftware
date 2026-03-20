import { ICentralRiesgoRepository } from "../interfaces/ICentralRiesgoRepository";

export class EvaluadorCredito {

  constructor(private riesgoRepo: ICentralRiesgoRepository) {}

  async evaluar(data: {
    tipoDoc: string;
    nroDoc: string;
    ingresos: number;
    egresos: number;
    monto: number;
    plazo: number;
  }): Promise<string> {

    if (data.plazo < 1 || data.plazo > 72) {
      return "RECHAZADO: Plazo inválido";
    }

    const balance = data.ingresos - data.egresos;

    if (balance <= 0) {
      return "RECHAZADO: Balance insuficiente";
    }

    const relacion = (data.monto / data.plazo) / balance;

    if (relacion >= 0.95) {
      return "RECHAZADO: Alto riesgo";
    }

    const puntaje = await this.riesgoRepo.obtenerPuntaje(data.tipoDoc, data.nroDoc);

    if (relacion >= 0.7) {
      return puntaje >= 800 ? "APROBADO" : "RECHAZADO";
    }

    if (relacion >= 0.4) {
      return puntaje >= 600 ? "APROBADO" : "RECHAZADO";
    }

    return puntaje >= 400 ? "APROBADO" : "RECHAZADO";
  }
}