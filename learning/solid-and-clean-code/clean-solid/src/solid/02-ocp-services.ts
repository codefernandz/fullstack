// EJERCICIO 02 - SOLID (OCP) - Servicios de Dominio

// ================================================================================
// En este ejercicio se aplica OCP a los servicios de dominio.
//
// PROBLEMA ORIGINAL:
//  - Cada servicio importaba `axios` directamente y construía la URL completa,
//    acoplando la lógica de negocio a una librería HTTP concreta.
//  - Añadir un nuevo servicio o cambiar la librería HTTP afectaba a los demás.
//
// SOLUCIÓN (Aplicando OCP):
//  1. Los servicios reciben `IHttpClient` por constructor (inyección de
//     dependencias) y ya no conocen Axios.
//  2. El endpoint se centraliza en una propiedad privada por servicio.
//  3. Se añade `CommentsService` como ejemplo de extensión sin modificar los
//     servicios existentes.
// ================================================================================

import type { IHttpClient } from './02-ocp-http-client';

/**
 * Servicio para obtener los "todos" desde la API.
 */
export class TodoService {
  private readonly endpoint = '/todos/';

  constructor(private readonly httpClient: IHttpClient) {}

  /**
   * Obtiene la lista de todos.
   *
   * @returns Lista de todos devuelta por la API.
   */
  async getTodoItems(): Promise<unknown[]> {
    const { data } = await this.httpClient.get<unknown[]>(this.endpoint);
    return data;
  }
}

/**
 * Servicio para obtener los posts desde la API.
 */
export class PostService {
  private readonly endpoint = '/posts';

  constructor(private readonly httpClient: IHttpClient) {}

  /**
   * Obtiene la lista de posts.
   *
   * @returns Lista de posts devuelta por la API.
   */
  async getPosts(): Promise<unknown[]> {
    const { data } = await this.httpClient.get<unknown[]>(this.endpoint);
    return data;
  }
}

/**
 * Servicio para obtener las fotos desde la API.
 */
export class PhotosService {
  private readonly endpoint = '/photos';

  constructor(private readonly httpClient: IHttpClient) {}

  /**
   * Obtiene la lista de fotos.
   *
   * @returns Lista de fotos devuelta por la API.
   */
  async getPhotos(): Promise<unknown[]> {
    const { data } = await this.httpClient.get<unknown[]>(this.endpoint);
    return data;
  }
}

// ================================================================================
// Extensión (OCP): nuevo servicio sin modificar los existentes.
// ================================================================================
/**
 * Servicio para obtener los comentarios desde la API.
 * OCP: añadir este servicio NO obliga a modificar los anteriores.
 */
export class CommentsService {
  private readonly endpoint = '/comments';

  constructor(private readonly httpClient: IHttpClient) {}

  async getComments(): Promise<unknown[]> {
    const { data } = await this.httpClient.get<unknown[]>(this.endpoint);
    return data;
  }
}
