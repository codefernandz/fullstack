// EJERCICIO 02 - SOLID (OCP) - Punto de Entrada

// ================================================================================
// En este ejercicio se aplica OCP en la composición de dependencias.
//
// PROBLEMA ORIGINAL:
//  - Los servicios se instanciaban sin recibir ningún cliente HTTP:
//    `new TodoService()`, `new PostService()`, `new PhotosService()`.
//  - Los servicios resolvían Axios internamente, impidiendo cambiar la
//    implementación sin modificar su código.
//
// SOLUCIÓN (Aplicando OCP + Inyección de Dependencias):
//  - El `main` decide qué implementación concreta de `IHttpClient` usar.
//  - Cambiar de Axios a Fetch (o a un mock en tests) solo requiere cambiar
//    la línea de creación del cliente.
//  - Los servicios permanecen cerrados a modificación.
// ================================================================================

import { AxiosHttpClient, type IHttpClient } from './02-ocp-http-client';
import { PhotosService, PostService, TodoService } from './02-ocp-services';

/** URL base de la API consumida. */
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

async function main(): Promise<void> {
  // Inyección de la implementación concreta del cliente HTTP.
  const httpClient: IHttpClient = new AxiosHttpClient(API_BASE_URL);

  // Composición: los servicios reciben la abstracción, no la librería concreta.
  const todoService = new TodoService(httpClient);
  const postService = new PostService(httpClient);
  const photosService = new PhotosService(httpClient);

  const todos = await todoService.getTodoItems();
  const posts = await postService.getPosts();
  const photos = await photosService.getPhotos();

  console.log({ todos, posts, photos });
}

main();
