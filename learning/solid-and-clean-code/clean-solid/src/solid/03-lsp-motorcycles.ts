// EJERCICIO 03 - SOLID (LSP + OCP) - Motocicletas

// ================================================================================
// En este ejercicio se aplica el principio de sustitución de Liskov (LSP) y el
// principio Abierto/Cerrado (OCP) a una jerarquía de motocicletas.
//
// PROBLEMA ORIGINAL (Code Smell):
//  - Cada motocicleta (Yamaha, Honda, Ducati, Suzuki) era una clase independiente
//    sin contrato común y con su propio método específico:
//      getYamahaSeats(), getHondaSeats(), etc.
//  - El cliente (`printPassengerCapacity`) tenía que comprobar el tipo con
//    `instanceof` para saber qué método llamar.
//  - Añadir una nueva motocicleta obligaba a modificar el cliente (violación OCP)
//    e impedía tratar a todas polimórficamente (violación LSP).
//
// SOLUCIÓN (LSP + OCP):
//  1. Se define la clase abstracta `Motorcycle` con `getPassengerCapacity()`.
//     LSP: cualquier subclase puede sustituir a `Motorcycle` sin alterar el
//     comportamiento esperado.
//  2. Todas las marcas extienden `Motorcycle` e implementan
//     `getPassengerCapacity()`.
//  3. OCP: añadir una motocicleta nueva solo requiere crear una nueva subclase;
//     el cliente no cambia.
// ================================================================================

/**
 * Clase base abstracta para todas las motocicletas.
 */
export abstract class Motorcycle {
  /**
   * Devuelve la capacidad de pasajeros de la motocicleta.
   */
  abstract getPassengerCapacity(): number;
}

/**
 * Motocicleta Yamaha.
 */
export class Yamaha extends Motorcycle {
  constructor(private readonly passengerCapacity: number) {
    super();
  }

  getPassengerCapacity(): number {
    return this.passengerCapacity;
  }
}

/**
 * Motocicleta Honda.
 */
export class Honda extends Motorcycle {
  constructor(private readonly passengerCapacity: number) {
    super();
  }

  getPassengerCapacity(): number {
    return this.passengerCapacity;
  }
}

/**
 * Motocicleta Ducati.
 */
export class Ducati extends Motorcycle {
  constructor(private readonly passengerCapacity: number) {
    super();
  }

  getPassengerCapacity(): number {
    return this.passengerCapacity;
  }
}

/**
 * Motocicleta Suzuki.
 */
export class Suzuki extends Motorcycle {
  constructor(private readonly passengerCapacity: number) {
    super();
  }

  getPassengerCapacity(): number {
    return this.passengerCapacity;
  }
}
