// EJERCICIO 03 - SOLID (LSP + OCP) - Punto de entrada

// ================================================================================
// En este archivo se consume la jerarquía de motocicletas aplicando LSP y OCP.
//
// PROBLEMA ORIGINAL (Code Smell):
//  - `printPassengerCapacity` recibía `(Yamaha | Honda | Ducati | Suzuki)[]` y
//    usaba una cadena de `instanceof` para llamar al método específico de cada
//    marca.
//  - Añadir una motocicleta obligaba a modificar este archivo (violación OCP).
//  - No se trataba a las motocicletas de forma polimórfica (violación LSP).
//
// SOLUCIÓN (LSP + OCP):
//  1. `printPassengerCapacity` recibe `Motorcycle[]` (LSP: cualquier subclase vale).
//  2. Se usa `forEach` y se llama al método común `getPassengerCapacity()`
//     sin comprobar el tipo concreto (polimorfismo).
//  3. Añadir una motocicleta nueva no obliga a tocar este archivo (OCP).
// ================================================================================

import { Ducati, Honda, Motorcycle, Suzuki, Yamaha } from './03-lsp-motorcycles';

/**
 * Imprime la capacidad de pasajeros de cada motocicleta.
 *
 * @param motorcycles - Lista de motocicletas.
 */
const printPassengerCapacity = (motorcycles: Motorcycle[]): void => {
  motorcycles.forEach((motorcycle) => {
    console.log(`${motorcycle.constructor.name}`, motorcycle.getPassengerCapacity());
  });
};

const motorcycles: Motorcycle[] = [new Yamaha(2), new Honda(2), new Ducati(1), new Suzuki(2)];

printPassengerCapacity(motorcycles);
