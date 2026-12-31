// EJERCICIO 04 - SOLID (ISP) - Punto de entrada

// ================================================================================
// En este archivo se consume la jerarquía de dispositivos aplicando ISP.
//
// PROBLEMA ORIGINAL (Code Smell):
//  - El cliente dependía de una interfaz gigante `SmartDevice` y tenía que
//    comprobar o ignorar métodos que no usaba.
//
// SOLUCIÓN (ISP):
//  1. Los clientes reciben interfaces pequeñas y específicas:
//     `Printable`, `Scannable`, `Faxable`, `Playable`.
//  2. Cada dispositivo implementa solo lo que necesita.
//  3. Añadir un nuevo dispositivo o capacidad no obliga a modificar a los
//     clientes existentes (ISP + OCP).
// ================================================================================

import {
  BasicPrinter,
  FaxMachine,
  MultifunctionPrinter,
  type Playable,
  type Printable,
  type Scannable,
  Scanner,
  SmartSpeaker,
} from './04-isp-interfaces';

/**
 * Envía un documento a imprimir.
 * Solo depende de `Printable` (no conoce fax, escáner ni audio).
 */
const printDocument = (device: Printable, document: string): void => {
  device.print(document);
};

/**
 * Solicita un escaneo.
 * Solo depende de `Scannable`.
 */
const scanDocument = (device: Scannable): void => {
  const file = device.scan();
  console.log('Archivo escaneado:', file);
};

/**
 * Envía un fax.
 * Solo depende de `Faxable`.
 */
const sendFax = (device: FaxMachine, number: string): void => {
  device.sendFax(number);
};

/**
 * Reproduce audio.
 * Solo depende de `Playable`.
 */
const playAudio = (device: Playable): void => {
  device.play();
};

// ================================================================================
// Uso de los dispositivos con las interfaces mínimas necesarias
// ================================================================================

const basicPrinter = new BasicPrinter();
const scanner = new Scanner();
const fax = new FaxMachine();
const speaker = new SmartSpeaker();
const multifunction = new MultifunctionPrinter();

printDocument(basicPrinter, 'informe.pdf');
printDocument(multifunction, 'contrato.pdf');

scanDocument(scanner);
scanDocument(multifunction);

sendFax(fax, '123-456-789');
sendFax(multifunction, '987-654-321');

playAudio(speaker);
