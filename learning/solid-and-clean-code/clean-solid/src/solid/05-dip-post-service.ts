// EJERCICIO 05 - SOLID (DIP) - Servicio de posts

// ================================================================================
// En este archivo se define el modelo `Post` y el servicio `PostService`.
//
// PROBLEMA ORIGINAL (Code Smell):
//  - `PostService` creaba internamente instancias de proveedores concretos
//    (dependencias ocultas).
//
// SOLUCIÓN (DIP):
//  1. `PostService` recibe `PostProvider` por constructor (inyección de
//     dependencias).
//  2. Ya no conoce ninguna implementación concreta; solo depende de la
//     abstracción.
// ================================================================================

import { PostProvider } from './05-dip-post-provider';

/**
 * Modelo de un post.
 */
export interface Post {
  body: string;
  id: number;
  title: string;
  userId: number;
}

/**
 * Servicio de dominio para obtener posts.
 *
 * DIP: depende de `PostProvider` (abstracción), no de una fuente de datos concreta.
 */
export class PostService {
  private posts: Post[] = [];

  constructor(private readonly postProvider: PostProvider) {}

  /**
   * Obtiene los posts desde el proveedor inyectado.
   *
   * @returns Lista de posts.
   */
  async getPosts(): Promise<Post[]> {
    this.posts = await this.postProvider.getPosts();
    return this.posts;
  }
}
