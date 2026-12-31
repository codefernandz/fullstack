// EJERCICIO 01 - SOLID (SRP)

// ================================================================================
// En este ejercicio se refactoriza un código que NO aplicaba el principio de
// responsabilidad única (SRP).
//
// PROBLEMA ORIGINAL:
//  - ProductBloc concentraba 4 responsabilidades distintas en una sola clase:
//    1. Obtener productos.
//    2. Guardar productos en base de datos.
//    3. Notificar a los clientes por correo.
//    4. Agregar productos al carrito de compras.
//
// SOLUCIÓN (Aplicando SRP y composición):
//  1. Se divide la clase monolítica en servicios especializados con una única
//     razón para cambiar:
//     - ProductService: lógica de obtención de productos.
//     - ProductRepository: persistencia de productos en BD.
//     - MailService: envío de notificaciones por correo.
//     - CartService: gestión del carrito de compras.
//  2. Se crean controladores de vista ligeros (ProductController y CartController)
//     que actúan como fachadas componiendo los servicios mediante inyección de
//     dependencias (bajo acoplamiento, sin herencia innecesaria).
// ================================================================================

// ================================================================================
// 1. Modelos de Dominio
// ================================================================================

export interface Product {
  id: number;
  name: string;
}

export interface EmailPayload {
  recipients: string[];
  subject: string;
  body: string;
}

// ================================================================================
// 2. Servicios con Responsabilidad Única (SRP)
// ================================================================================

/**
 * Responsabilidad única: obtener información de productos.
 */
export class ProductService {
  /**
   * Obtiene un producto por su ID.
   *
   * @param id - Identificador del producto.
   * @returns El producto obtenido.
   */
  getProduct(id: number): Product {
    const product: Product = { id, name: 'OLED Tv' };
    console.log('Producto: ', product);
    return product;
  }
}

/**
 * Responsabilidad única: persistencia de productos en la base de datos.
 */
export class ProductRepository {
  /**
   * Guarda un producto en la base de datos.
   *
   * @param product - Producto a guardar.
   */
  saveProduct(product: Product): void {
    console.log('Guardando en base de datos', product);
  }
}

/**
 * Responsabilidad única: envío de correos electrónicos.
 */
export class MailService {
  /**
   * Envía un correo a los clientes.
   *
   * @param payload - Datos del correo (destinatarios, asunto y cuerpo).
   */
  notifyClients(payload: EmailPayload): void {
    console.log('Enviando correo a los clientes:', payload);
  }
}

/**
 * Responsabilidad única: gestión del carrito de compras.
 */
export class CartService {
  private items: number[] = [];

  /**
   * Agrega un producto al carrito de compras.
   *
   * @param productId - ID del producto a agregar.
   */
  addToCart(productId: number): void {
    this.items.push(productId);
    console.log('Agregando al carrito ', productId);
  }

  /**
   * Devuelve los productos actualmente en el carrito.
   */
  getItems(): number[] {
    return [...this.items];
  }
}

// ================================================================================
// 3. Controladores de Vista (Fachadas por Composición)
// ================================================================================

// Usualmente, esto es una clase para controlar la vista que es desplegada al usuario.
// Recuerden que podemos tener muchas vistas que realicen este mismo trabajo.
// NOTA (SRP): los controladores solo coordinan la vista y delegan en los servicios.

/**
 * Controlador de la vista de productos.
 * Compone ProductService, ProductRepository y MailService.
 */
export class ProductController {
  constructor(
    private readonly productService: ProductService,
    private readonly productRepository: ProductRepository,
    private readonly mailService: MailService
  ) {}

  /**
   * Carga un producto para mostrarlo en la vista.
   *
   * @param id - Identificador del producto.
   * @returns El producto cargado.
   */
  loadProduct(id: number): Product {
    return this.productService.getProduct(id);
  }

  /**
   * Guarda un producto desde la vista.
   *
   * @param product - Producto a guardar.
   */
  saveProduct(product: Product): void {
    this.productRepository.saveProduct(product);
  }

  /**
   * Solicita notificar a los clientes desde la vista.
   */
  notifyClients(): void {
    this.mailService.notifyClients({
      recipients: ['clientes@example.com'],
      subject: 'Nuevo producto disponible',
      body: 'Se ha agregado un nuevo producto OLED TV.',
    });
  }
}

/**
 * Controlador de la vista del carrito de compras.
 * Compone CartService.
 */
export class CartController {
  constructor(private readonly cartService: CartService) {}

  /**
   * Agrega un producto al carrito desde la vista.
   *
   * @param productId - Identificador del producto.
   */
  onAddToCart(productId: number): void {
    this.cartService.addToCart(productId);
  }
}

// ================================================================================
// 4. Composición e Instancia de Ejemplo
// ================================================================================

// Inyección de dependencias (bajo acoplamiento)
const productService = new ProductService();
const productRepository = new ProductRepository();
const mailService = new MailService();
const cartService = new CartService();

const productController = new ProductController(productService, productRepository, mailService);
const cartController = new CartController(cartService);

productController.loadProduct(10);
productController.saveProduct({ id: 10, name: 'OLED TV' });
productController.notifyClients();
cartController.onAddToCart(10);
