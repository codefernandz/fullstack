// EJERCICIO 02 - SOLID (OCP) - Cliente HTTP

// ================================================================================
// En este ejercicio se aplica el principio Abierto/Cerrado (OCP):
// las entidades deben estar abiertas a extensión, pero cerradas a modificación.
//
// PROBLEMA ORIGINAL:
//  - Cada servicio (Todo, Post, Photos) importaba `axios` directamente y repetía
//    la URL base de la API.
//  - Cambiar de librería HTTP (p. ej. a fetch) o cambiar la URL base obligaba a
//    modificar todos los servicios existentes.
//  - No se podía sustituir el cliente por un mock en tests sin tocar los servicios.
//
// SOLUCIÓN (Aplicando OCP):
//  1. Se define la abstracción `IHttpClient` (punto de extensión).
//  2. Se crean implementaciones concretas (`AxiosHttpClient`, `FetchHttpClient`)
//     sin tocar los servicios.
//  3. La URL base se centraliza en el constructor del cliente.
// ================================================================================

/**
 * Respuesta genérica de una petición HTTP.
 */
export interface HttpResponse<T = unknown> {
  data: T;
  status: number;
}

/**
 * Contrato que deben cumplir todos los clientes HTTP.
 * OCP: los servicios dependen de esta abstracción, no de una librería concreta.
 */
export interface IHttpClient {
  /**
   * Realiza una petición GET.
   *
   * @param url - URL o ruta relativa del recurso.
   * @returns Respuesta con datos y estado HTTP.
   */
  get<T = unknown>(url: string): Promise<HttpResponse<T>>;
}

import axios from 'axios';

/**
 * Implementación de `IHttpClient` basada en Axios.
 */
export class AxiosHttpClient implements IHttpClient {
  constructor(private readonly baseUrl: string = '') {}

  /**
   * Realiza una petición GET con Axios.
   *
   * @param url - URL o ruta relativa del recurso.
   * @returns Respuesta con datos y estado HTTP.
   */
  async get<T = unknown>(url: string): Promise<HttpResponse<T>> {
    const { data, status } = await axios.get<T>(`${this.baseUrl}${url}`);
    return { data, status };
  }
}

/**
 * Implementación de `IHttpClient` usando `fetch` nativo.
 * OCP: nueva forma de hacer peticiones sin modificar los servicios existentes.
 */
export class FetchHttpClient implements IHttpClient {
  constructor(private readonly baseUrl: string = '') {}

  async get<T = unknown>(url: string): Promise<HttpResponse<T>> {
    const response = await fetch(`${this.baseUrl}${url}`);
    const data = (await response.json()) as T;
    return { data, status: response.status };
  }
}
