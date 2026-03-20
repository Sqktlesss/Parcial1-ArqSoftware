# Cred App

Proyecto de ejemplo para un Evaluador de Crédito con arquitectura limpia y pruebas unitarias.

## Estructura del proyecto

- `src/domain/interfaces/ICentralRiesgoRepository.ts`: Interfaz para el repositorio de scores.
- `src/domain/services/EvaluadorCredito.ts`: Lógica de negocio del evaluador de crédito.
- `src/infrastructure/repositories/CentralRiesgoApi.ts`: Implementación de acceso a API externa (simulada).
- `src/infrastructure/repositories/CentralRiesgoMock.ts`: Implementación mock para pruebas y demo.
- `src/presentation/app.ts`: Punto de entrada de la aplicación (demo en consola).
- `src/tests/EvaluadorCredito.test.ts`: Prueba unitaria con Jest y ts-jest.

## Tecnologías y herramientas usadas

- Node.js (CommonJS)
- TypeScript para tipado y estructura
- Jest + ts-jest para pruebas unitarias
- Arquitectura por capas (Domain / Infrastructure / Presentation)

## Instalación (Windows / Linux / macOS)

1. Clonar el proyecto:
   ```bash
   git clone <url-del-repo>
   cd cred-app
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Verificar versión de Node.js (recomendado >= 18):
   ```bash
   node -v
   ```

4. Ejecutar tests:
   ```bash
   npm test
   ```

## Ejecución del proyecto

Este proyecto no incluye script de compilación explícito, pero puedes ejecutar `src/presentation/app.ts` con un ejecutor de TypeScript (por ejemplo `ts-node`) o compilar a JavaScript con `tsc`.

### Opción A: Ejecutar con ts-node (recomendado para desarrollo)

1. Instalar `ts-node` y `typescript` global o local:
   ```bash
   npm install -D ts-node typescript
   ```

2. Ejecutar:
   ```bash
   npx ts-node src/presentation/app.ts
   ```

### Opción B: Compilar con tsc y ejecutar JavaScript

1. Agregar `tsconfig.json` si no existe.
2. Compilar:
   ```bash
   npx tsc
   ```
3. Ejecutar el archivo compilado en `dist` (o carpeta de salida):
   ```bash
   node dist/presentation/app.js
   ```

## Buenas prácticas para un funcionamiento óptimo

- Mantén la lógica de negocio en `src/domain` y la infraestructura en `src/infrastructure`.
- No mezcles lógica de validación y fuentes de datos; usa la interfaz `ICentralRiesgoRepository` para inyectar dependencias.
- Usa mocks en pruebas unitarias para aislar el servicio.
- Añade validaciones de entrada claras (el servicio ya valida plazo, ingresos/egresos y relación de deuda).
- Agrega un `tsconfig.json` con opciones estrictas (`strict`, `noImplicitAny`, `strictNullChecks`) para mayor calidad.
- Ejecuta tests con `npm test` antes de mergear cambios.

## Cómo extender pruebas

- Crea más tests en `src/tests` para cada rama de negocio (`RECHAZADO`, `CONDICIONAL`, `APROBADO`).
- Simula distintos `puntaje` desde `CentralRiesgoMock` o `jest.mock`.

## Flujo recomendado de cambios

1. Escribir/ajustar la lógica en `src/domain/services/EvaluadorCredito.ts`.
2. Actualizar interfaces si es necesario (`src/domain/interfaces/*`).
3. Añadir o actualizar implementación de repositorio.
4. Agregar/ajustar pruebas en `src/tests/*`.
5. Ejecutar `npm test`.

## Manual de usuario

Para documentación completa, consulta `MANUAL_USUARIO.md`.

---