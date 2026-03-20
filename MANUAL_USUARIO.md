# Manual de usuario: Evaluador de Crédito

## 1) ¿Qué hace este programa?

Este proyecto evalúa solicitudes de crédito con reglas de negocio. Recibe datos financieros básicos (ingresos, egresos, monto y plazo), consulta un puntaje de riesgo y devuelve una decisión:
- `APROBADO`
- `RECHAZADO`
- `RECHAZADO: ...` con motivo


## 2) Cómo funciona la evaluación

La función principal es `EvaluadorCredito.evaluar(...)`:
1. Valida `plazo` (1 a 72 meses).
2. Calcula `balance = ingresos - egresos`; si balance <= 0, rechaza.
3. Calcula `relacion = (monto / plazo) / balance`.
   - Si relación >= 0.95 → `RECHAZADO: Alto riesgo`.
4. Llama a `obtenerPuntaje(tipoDoc, nroDoc)` en el repositorio de riesgo.
5. Decide según relación y puntaje:
   - Relación >= 0.7 → aprueba si puntaje >= 800.
   - Relación >= 0.4 → aprueba si puntaje >= 600.
   - Relación < 0.4 → aprueba si puntaje >= 400.
6. Devuelve resultado de texto.

## 2) Ejecución paso a paso

### 3.1 Instalar dependencias

En la raíz del proyecto:
```bash
npm install
```

### 3.2 Ejecutar en desarrollo

```bash
npx ts-node --transpile-only src/presentation/app.ts
```

Se mostrará en consola el resultado como `Resultado: APROBADO` o `Resultado: RECHAZADO`.

### 3.3 Ejecutar pruebas

```bash
npm test
```

## 4) Cómo usar tus propios datos

Edita `src/presentation/app.ts` para enviar un objeto con los campos requeridos:
- `tipoDoc` (string)
- `nroDoc` (string)
- `ingresos` (number)
- `egresos` (number)
- `monto` (number)
- `plazo` (number)

Ejemplo:
```ts
const resultado = await evaluador.evaluar({
  tipoDoc: "DNI",
  nroDoc: "12345678",
  ingresos: 5000,
  egresos: 1500,
  monto: 20000,
  plazo: 24,
});
```

## 5) Interpretar resultados

- `APROBADO`: la solicitud cumple reglas.
- `RECHAZADO`: no cumple reglas.
- `RECHAZADO: ...`: rechazo con razón específica (plazo, balance, riesgo).

## 6) Extensiones y mejores prácticas

- Usa `CentralRiesgoMock` para pruebas y `CentralRiesgoApi` para entorno real.
- Mantén la lógica de negocio en `src/domain` y la dependencia por interfaz.
- Agrega validaciones adicionales si necesitas reglas de negocio más estrictas.
- Ejecute `npm test` después de cada cambio.

## 7) Recomendaciones de operación

1. Usa un entorno de Node.js estable (preferible v18+).
2. Mantén `tsconfig.json` con `strict: true`.
3. No mezcles reglas de evaluación en `app.ts`; solo instanciar y ejecutar.
4. Documenta cada cambio de regla en comentarios o en el manual.
