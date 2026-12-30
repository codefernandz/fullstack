// EJERCICIO 01 - CODE SMELL

// ================================================================================
// En este ejercicio se presenta un ejemplo de Singleton implementado con un
// IIFE (Immediately Invoked Function Expression).
//
// PROBLEMA ORIGINAL (Code Smell):
//  - Estado global: la instancia vive en el closure del IIFE y persiste durante
//    toda la aplicación.
//  - Dificultad para testear: no se puede resetear fácilmente entre tests.
//  - Acoplamiento: los consumidores dependen del singleton concreto, no de una
//    abstracción.
//
// SOLUCIÓN (Tipado para TypeScript):
//  1. Se define la interfaz `SingletonInstance` con la forma real del objeto.
//  2. El estado interno se tipa como `SingletonInstance | undefined`.
//  3. `createInstance()` y `getInstance()` devuelven `SingletonInstance`.
//
// El code smell se conserva intencionadamente (no se refactoriza a inyección
// de dependencias).
// ================================================================================

// ================================================================================
// 1.1 Tipo de la instancia del Singleton.
// ================================================================================
interface SingletonInstance {
  readonly message: string;
}

// ================================================================================
// 1.2 Singleton: instancia única mediante IIFE.
// ================================================================================
const Singleton = (function (): { getInstance: () => SingletonInstance } {
  let instance: SingletonInstance | undefined;

  /**
   * Crea la instancia única del Singleton.
   */
  function createInstance(): SingletonInstance {
    return { message: 'I am the instance' };
  }

  return {
    /**
     * Devuelve la instancia única, creándola si no existe.
     */
    getInstance(): SingletonInstance {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();

// ================================================================================
// 1.3 Uso del Singleton.
// ================================================================================
function main(): void {
  const instance1 = Singleton.getInstance();
  const instance2 = Singleton.getInstance();

  console.log('Misma instancia? ', instance1 === instance2);
}

main();
