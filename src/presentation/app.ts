import { EvaluadorCredito } from "../domain/services/EvaluadorCredito";
import { CentralRiesgoApi } from "../infrastructure/repositories/CentralRiesgoApi";

const repo = new CentralRiesgoApi();
const evaluador = new EvaluadorCredito(repo);

async function main() {
  const resultado = await evaluador.evaluar({
    tipoDoc: "CC",
    nroDoc: "123",
    ingresos: 3000,
    egresos: 1000,
    monto: 10000,
    plazo: 12
  });

  console.log("Resultado:", resultado);
}

main();