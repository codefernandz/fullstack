// EJERCICIO 01 - CODE SMELL

// ================================================================================
// En este ejercicio se presenta un ejemplo de Singleton implementado con un
// IIFE (Immediately Invoked Function Expression). Se refactoriza para que
// esté correctamente tipado en TypeScript y se documenta su estructura.
//
// CODE SMELL: estado global, dificultad para testear y acoplamiento.
// ================================================================================

// ================================================================================
// 1.1 Tipo de la instancia del Singleton.
// ================================================================================
/**
 * Representa la instancia única del Singleton.
 */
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
   *
   * @returns Nueva instancia del objeto.
   */
  function createInstance(): SingletonInstance {
    return { message: 'I am the instance' };
  }

  return {
    /**
     * Devuelve la instancia única, creándola si no existe.
     *
     * @returns Instancia única del Singleton.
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
