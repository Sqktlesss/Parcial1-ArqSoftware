import { EvaluadorCredito } from "../domain/services/EvaluadorCredito";
import { CentralRiesgoMock } from "../infrastructure/repositories/CentralRiesgoMock";

describe("EvaluadorCredito", () => {

  test("Rechazado por plazo inválido", async () => {
    const evaluador = new EvaluadorCredito(new CentralRiesgoMock());

    const result = await evaluador.evaluar({
      tipoDoc: "CC",
      nroDoc: "123",
      ingresos: 3000,
      egresos: 1000,
      monto: 5000,
      plazo: 0
    });

    expect(result).toContain("RECHAZADO");
  });

  test("Rechazado por balance negativo", async () => {
    const evaluador = new EvaluadorCredito(new CentralRiesgoMock());

    const result = await evaluador.evaluar({
      tipoDoc: "CC",
      nroDoc: "123",
      ingresos: 1000,
      egresos: 2000,
      monto: 5000,
      plazo: 12
    });

    expect(result).toContain("RECHAZADO");
  });

  test("Rechazado por relación >= 0.95", async () => {
    const evaluador = new EvaluadorCredito(new CentralRiesgoMock());

    const result = await evaluador.evaluar({
      tipoDoc: "CC",
      nroDoc: "123",
      ingresos: 2000,
      egresos: 1000,
      monto: 10000,
      plazo: 1
    });

    expect(result).toContain("RECHAZADO");
  });

  test("Aprobado con relación >= 0.7 y puntaje >= 800", async () => {
    const evaluador = new EvaluadorCredito(new CentralRiesgoMock());

    const result = await evaluador.evaluar({
      tipoDoc: "CC",
      nroDoc: "123",
      ingresos: 5000,
      egresos: 1000,
      monto: 20000,
      plazo: 12
    });

    expect(result).toBe("APROBADO");
  });

  test("Rechazado con relación >= 0.7 y puntaje bajo", async () => {
    const evaluador = new EvaluadorCredito(new CentralRiesgoMock());

    const result = await evaluador.evaluar({
      tipoDoc: "CC",
      nroDoc: "789",
      ingresos: 5000,
      egresos: 1000,
      monto: 20000,
      plazo: 12
    });

    expect(result).toBe("RECHAZADO");
  });

  test("Aprobado con relación >= 0.4 y puntaje >= 600", async () => {
    const evaluador = new EvaluadorCredito(new CentralRiesgoMock());

    const result = await evaluador.evaluar({
      tipoDoc: "CC",
      nroDoc: "456",
      ingresos: 5000,
      egresos: 1000,
      monto: 10000,
      plazo: 12
    });

    expect(result).toBe("APROBADO");
  });

  test("Aprobado con relación < 0.4 y puntaje >= 400", async () => {
    const evaluador = new EvaluadorCredito(new CentralRiesgoMock());

    const result = await evaluador.evaluar({
      tipoDoc: "CC",
      nroDoc: "789", 
      ingresos: 8000,
      egresos: 1000,
      monto: 2000,
      plazo: 12
    });

    expect(result).toBe("APROBADO");
  });

});