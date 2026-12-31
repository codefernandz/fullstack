# Principios SOLID y Clean Code

Curso práctico de **Clean Code** y **SOLID** en TypeScript. Cada ejercicio parte de un código con problemas (nombres pobres, lógica enredada, responsabilidades mezcladas, alto acoplamiento) y propone refactorizarlo conservando su comportamiento. El material se organiza en dos bloques: buenas prácticas de código limpio y detección de _code smells_.

## Contenido del curso

### Clean Code

1. [Nombres significativos](./src/clean-code/01-meaningful-names.ts): renombrar variables y funciones para que expresen claramente su propósito.
2. [Nombres de variables y funciones](./src/clean-code/02-naming-variables-functions.ts): refactorizar nombres de variables, parámetros y funciones sin cambiar valores ni comportamiento.
3. [Nombres de funciones y parámetros](./src/clean-code/03-naming-functions-parameters.ts): función y parámetro deben decir qué hacen y qué reciben.
4. [Simplificar la lógica](./src/clean-code/04-simplify-logic.ts): eliminar condicionales triples, `else` innecesarios y expresiones difíciles de leer.
5. [Principio DRY](./src/clean-code/05-dry-principle.ts): extraer la lógica de validación repetida en la clase `Product` a validadores reutilizables.
6. [SRP: no aplicado](./src/clean-code/06-srp-not-applied.ts): ejemplo de `UserSettings` concentrando persona, usuario, credenciales, persistencia y notificaciones.
7. [SRP: no aplicado (mejorado)](./src/clean-code/07-srp-not-applied-improved.ts): misma violación de SRP, pero con interfaces y props objects para evidenciar el problema con mejor estructura.
8. [DRY y composición](./src/clean-code/08-dry-and-composition.ts): refactorizar el ejercicio anterior con helpers reutilizables y composición sobre herencia.
9. [SRP y composición](./src/clean-code/09-srp-composition.ts): cada clase con una sola razón para cambiar; `InputElement` compuesto por `HtmlElement`, `InputAttributes` e `InputEvents`.
10. [Estructura de clases](./src/clean-code/10-class-structure.ts): ordenar propiedades y métodos, usar factory methods, privados y getters/setters, aplicando SRP y composición.

### SOLID

1. [SRP — Producto y carrito](./src/solid/01-spr.ts): dividir un bloque monolítico en servicios con una sola razón para cambiar (ProductService, ProductRepository, notificaciones y carrito), aplicando responsabilidad única y composición.
2. [OCP — Cliente HTTP y servicios](./src/solid/02-ocp-http-client.ts): abstracción `IHttpClient` con implementaciones `AxiosHttpClient` y `FetchHttpClient`. Los servicios de dominio ([servicios](./src/solid/02-ocp-services.ts)) reciben el cliente por constructor y el [punto de entrada](./src/solid/02-ocp-main.ts) decide la implementación.
3. [LSP + OCP — Motocicletas](./src/solid/03-lsp-motorcycles.ts): sustituir una jerarquía sin contrato común por la clase abstracta `Motorcycle` y tratar todas las motos polimórficamente desde [el punto de entrada](./src/solid/03-lsp-main.ts).
4. [ISP — Interfaces segregadas](./src/solid/04-isp-interfaces.ts): romper la interfaz gorda `SmartDevice` en `Printable`, `Scannable`, `Faxable` y `Playable`; cada dispositivo implementa solo lo que necesita ([main](./src/solid/04-isp-main.ts)).
5. [DIP + LSP + OCP — Proveedores de posts](./src/solid/05-dip-post-provider.ts): abstracción `PostProvider` con `PostService` ([servicio](./src/solid/05-dip-post-service.ts)) dependiendo de la interfaz, no de `LocalDataBaseService` ni `JsonDataBaseService`. La composición se decide en [main](./src/solid/05-dip-main.ts).

### Code Smells

1. [Singleton](./src/code-smell/01-singleton.ts): ejemplo clásico de Singleton con IIFE, correctamente tipado; estado global, difícil de testear y acoplado.
2. [Alto acoplamiento](./src/code-smell/02-high-coupling.ts): `UserSettings` depende de toda la cadena `Person → User → UserSettings` y reenvía datos entre capas.
3. [Bajo acoplamiento](./src/code-smell/03-low-coupling.ts): misma funcionalidad con piezas independientes, composición y una sola razón para cambiar por clase.

## Cómo usar las prácticas

1. Abre la carpeta del proyecto en tu editor.
2. Lee la cabecera de cada ejercicio: indica el objetivo y las tareas marcadas con `TODO`.
3. Refactoriza el archivo para aplicar el principio correspondiente **sin cambiar el comportamiento**.
4. Compara tu solución con la versión de referencia que aparece en el mismo archivo (bloque de ejemplo/tarea).

Los ejercicios de `clean-code` avanzan de forma progresiva: del 06 al 08 se ve el mismo problema de SRP con distintos niveles de solución, y del 08 al 10 se combinan DRY, composición y estructura de clases.

## Preparación

Requisitos:

- Node.js 22.12 o posterior.
- Yarn 1.22.22 (la versión asociada al archivo `yarn.lock`).

```bash
yarn install --frozen-lockfile
yarn dev
```

Vite muestra en la terminal la dirección local para abrir el proyecto.

## Comandos

| Comando          | Uso                                                               |
| ---------------- | ----------------------------------------------------------------- |
| `yarn dev`       | Inicia el servidor de desarrollo.                                 |
| `yarn dev:tsx`   | Ejecuta `index.ts` con tsx y reinicia al detectar cambios.        |
| `yarn build`     | Comprueba los tipos y genera la versión de producción en `dist/`. |
| `yarn preview`   | Sirve localmente la compilación de producción.                    |
| `yarn typecheck` | Ejecuta solo la comprobación de TypeScript.                       |

Para revisar un ejercicio concreto sin arrancar Vite:

```bash
npx tsx src/clean-code/10-class-structure.ts
```

## Estructura

```text
clean-solid/
├── index.html
├── index.ts
├── package.json
├── tsconfig.json
├── yarn.lock
└── src/
    ├── main.ts
    ├── style.css
    ├── clean-code/     # Ejercicios de buenas prácticas
    ├── code-smell/     # Ejercicios de detección de malos patrones
    └── solid/          # Ejercicios SOLID (SRP, OCP, LSP, ISP y DIP)
```

## Criterios para los ejercicios

- Mantén las reglas de negocio separadas del DOM y de los detalles de entrada/salida.
- Prefiere funciones y módulos pequeños con responsabilidades claras.
- Añade pruebas que describan el comportamiento observable de cada ejercicio.
- Crea carpetas y capas cuando el problema lo justifique; evita abstraer antes de tener una necesidad real.
