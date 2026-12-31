// EJERCICIO 04 - SOLID (ISP) - Interfaces segregadas

// ================================================================================
// En este ejercicio se aplica el Principio de Segregación de Interfaces (ISP).
//
// PROBLEMA ORIGINAL (Code Smell):
//  - Se definía una interfaz "gorda" `SmartDevice` con métodos de impresión,
//    escaneo, fax, reproducción y notificación.
//  - Cualquier dispositivo que implementara `SmartDevice` estaba obligado a
//    implementar métodos que no usaba:
//      * Una impresora básica tenía que implementar `sendFax()` y `playMusic()`.
//      * Un altavoz tenía que implementar `print()` y `scan()`.
//  - Esto obligaba a dejar métodos vacíos o lanzar errores en tiempo de
//    ejecución, rompiendo la cohesión y la claridad del contrato.
//
// SOLUCIÓN (ISP):
//  1. Se segrega la interfaz "gorda" en interfaces pequeñas y específicas:
//     - `Printable`  -> print()
//     - `Scannable`  -> scan()
//     - `Faxable`    -> sendFax()
//     - `Playable`   -> play()
//  2. Cada dispositivo implementa SOLO las interfaces que necesita.
//  3. Los clientes dependen de la interfaz mínima que realmente usan, no de
//     una interfaz con métodos innecesarios.
// ================================================================================

// ================================================================================
// 1. Interfaces segregadas (pequeñas y específicas)
// ================================================================================

/**
 * Contrato para dispositivos capaces de imprimir.
 */
export interface Printable {
  print(document: string): void;
}

/**
 * Contrato para dispositivos capaces de escanear.
 */
export interface Scannable {
  scan(): string;
}

/**
 * Contrato para dispositivos capaces de enviar fax.
 */
export interface Faxable {
  sendFax(number: string): void;
}

/**
 * Contrato para dispositivos capaces de reproducir audio.
 */
export interface Playable {
  play(): void;
}

// ================================================================================
// 2. Dispositivos concretos (implementan solo lo que necesitan)
// ================================================================================

/**
 * Impresora básica: solo imprime (no escanea, no envía fax, no reproduce).
 */
export class BasicPrinter implements Printable {
  print(document: string): void {
    console.log(`Imprimiendo documento: ${document}`);
  }
}

/**
 * Escáner: solo escanea.
 */
export class Scanner implements Scannable {
  scan(): string {
    console.log('Escaneando documento...');
    return 'documento-escaneado.pdf';
  }
}

/**
 * Fax: solo envía fax.
 */
export class FaxMachine implements Faxable {
  sendFax(number: string): void {
    console.log(`Enviando fax al número: ${number}`);
  }
}

/**
 * Altavoz inteligente: solo reproduce audio.
 */
export class SmartSpeaker implements Playable {
  play(): void {
    console.log('Reproduciendo música...');
  }
}

/**
 * Impresora multifunción: implementa varias interfaces (las que sí necesita).
 */
export class MultifunctionPrinter implements Printable, Scannable, Faxable {
  print(document: string): void {
    console.log(`Imprimiendo documento: ${document}`);
  }

  scan(): string {
    console.log('Escaneando documento...');
    return 'documento-escaneado.pdf';
  }

  sendFax(number: string): void {
    console.log(`Enviando fax al número: ${number}`);
  }
}
