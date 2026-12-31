// EJERCICIO 05 - SOLID (DIP + LSP + OCP) - Proveedores de posts

// ================================================================================
// En este ejercicio se aplica el principio de inversión de dependencias (DIP),
// junto con Liskov (LSP) y Abierto/Cerrado (OCP).
//
// PROBLEMA ORIGINAL (Code Smell):
//  - `PostService` instanciaba directamente proveedores concretos
//    (`LocalDataBaseService`, `JsonDataBaseService`), creando una dependencia
//    oculta y fuerte hacia implementaciones específicas.
//  - Cambiar la fuente de datos obligaba a modificar `PostService` (violación
//    de DIP y OCP).
//  - No existía un contrato común que garantizara que todos los proveedores
//    devolvieran el mismo tipo de datos (violación de LSP).
//
// SOLUCIÓN (DIP + LSP + OCP):
//  1. Se define la abstracción `PostProvider` con `getPosts(): Promise<Post[]>`.
//  2. Cada fuente de datos implementa `PostProvider` (LSP: todas son
//     sustituibles entre sí por el servicio).
//  3. `PostService` dependerá de la abstracción `PostProvider`, no de clases
//     concretas (DIP).
//  4. Añadir un nuevo proveedor no obliga a tocar `PostService` (OCP).
// ================================================================================

import type { Post } from './05-dip-post-service';
import localPosts from './data/local-database.json';

/**
 * Abstracción que deben implementar todas las fuentes de datos de posts.
 *
 * DIP: `PostService` depende de esta abstracción, no de implementaciones concretas.
 * LSP: cualquier implementación puede sustituir a otra sin romper el servicio.
 */
export abstract class PostProvider {
  /**
   * Devuelve la lista de posts.
   */
  abstract getPosts(): Promise<Post[]>;
}

/**
 * Proveedor de posts en memoria (datos hardcodeados).
 */
export class InMemoryPostProvider implements PostProvider {
  async getPosts(): Promise<Post[]> {
    return [
      {
        userId: 1,
        id: 1,
        title: 'sunt aut facere repellat provident occaecati excepturi optio reprehenderit',
        body: 'quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam nostrum rerum est autem sunt rem eveniet architecto',
      },
      {
        userId: 1,
        id: 2,
        title: 'qui est esse',
        body: 'est rerum tempore vitae sequi sint nihil reprehenderit dolor beatae ea dolores neque fugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis qui aperiam non debitis possimus qui neque nisi nulla',
      },
    ];
  }
}

/**
 * Proveedor de posts que lee desde un archivo JSON local.
 */
export class JsonFilePostProvider implements PostProvider {
  async getPosts(): Promise<Post[]> {
    return localPosts as Post[];
  }
}

/**
 * Proveedor de posts que consume una API remota.
 */
export class RemoteApiPostProvider implements PostProvider {
  async getPosts(): Promise<Post[]> {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    return (await response.json()) as Post[];
  }
}
