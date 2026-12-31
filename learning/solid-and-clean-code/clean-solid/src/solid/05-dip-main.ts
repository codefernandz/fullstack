// EJERCICIO 05 - SOLID (DIP) - Punto de entrada

// ================================================================================
// En este archivo se realiza la composición de dependencias (Inyección de
// Dependencias), aplicando DIP.
//
// PROBLEMA ORIGINAL (Code Smell):
//  - `PostService` decidía internamente qué proveedor usar.
//
// SOLUCIÓN (DIP):
//  1. Aquí se decide QUÉ implementación concreta de `PostProvider` inyectar.
//  2. Cambiar de una fuente en memoria a una API remota solo requiere cambiar
//     esta línea, sin modificar `PostService`.
//  3. `PostService` queda cerrado a modificación y abierto a extensión (OCP).
// ================================================================================

import { PostProvider, RemoteApiPostProvider } from './05-dip-post-provider';
import { PostService } from './05-dip-post-service';

// Composición (Inyección de Dependencias)
(async () => {
  // Podemos cambiar el proveedor por cualquiera que implemente PostProvider:
  // - new InMemoryPostProvider()
  // - new JsonFilePostProvider()
  // - new RemoteApiPostProvider()
  const postProvider: PostProvider = new RemoteApiPostProvider();

  const postService = new PostService(postProvider);

  const posts = await postService.getPosts();

  console.log({ posts });
})();
