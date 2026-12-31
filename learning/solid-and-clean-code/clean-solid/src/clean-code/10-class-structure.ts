// EJERCICIO 10

// ================================================================================
// En este ejercicio se aplican las recomendaciones de estructura de clases:
//
// PROPIEDADES:
//   1. Propiedades estáticas
//   2. Propiedades públicas al final
//
// MÉTODOS:
//   1. Constructores estáticos (factory methods)
//   2. Constructor
//   3. Métodos estáticos
//   4. Métodos privados
//   5. Resto de métodos de instancia (de mayor a menor importancia)
//   6. Getters y Setters al final
//
// Además se aplica SRP y composición sobre herencia.
// ================================================================================

type Currency = 'EUR' | 'USD' | 'GBP';

// ================================================================================
// 10.1 Money: value object con estructura de clase ordenada.
// ================================================================================
export class Money {
  // 1. Propiedades estáticas
  private static readonly DEFAULT_CURRENCY: Currency = 'EUR';

  // 2. Propiedades públicas (al final de las propiedades)
  public readonly amount: number;
  public readonly currency: Currency;

  // 1. Constructores estáticos
  /**
   * Crea una instancia de Money a partir de un valor y una moneda.
   *
   * @param amount - Cantidad monetaria.
   * @param currency - Moneda (por defecto EUR).
   * @returns Nueva instancia de Money.
   */
  static from(amount: number, currency: Currency = Money.DEFAULT_CURRENCY): Money {
    return new Money(amount, currency);
  }

  /**
   * Crea una instancia de Money a partir de una cadena "100 EUR".
   *
   * @param value - Cadena con formato "<amount> <currency>".
   * @returns Nueva instancia de Money.
   */
  static parse(value: string): Money {
    const [amount, currency] = value.split(' ');
    return new Money(Number(amount), currency as Currency);
  }

  /**
   * Devuelve una instancia de Money con valor cero.
   *
   * @param currency - Moneda (por defecto EUR).
   * @returns Nueva instancia de Money con amount 0.
   */
  static zero(currency: Currency = Money.DEFAULT_CURRENCY): Money {
    return new Money(0, currency);
  }

  // 2. Constructor
  private constructor(amount: number, currency: Currency) {
    this.validateCurrency(currency);
    this.amount = amount;
    this.currency = currency;
  }

  // 3. Métodos estáticos
  /**
   * Suma dos instancias de Money con la misma moneda.
   *
   * @param a - Primer operando.
   * @param b - Segundo operando.
   * @returns Nueva instancia con la suma.
   * @throws {Error} Si las monedas no coinciden.
   */
  static sum(a: Money, b: Money): Money {
    if (a.currency !== b.currency) {
      throw Error(`Cannot sum ${a.currency} and ${b.currency}`);
    }
    return new Money(a.amount + b.amount, a.currency);
  }

  // 4. Métodos privados
  /**
   * Valida que la moneda sea soportada.
   *
   * @param currency - Moneda a validar.
   * @throws {Error} Si la moneda no está soportada.
   */
  private validateCurrency(currency: Currency): void {
    if (!['EUR', 'USD', 'GBP'].includes(currency)) {
      throw Error(`Unsupported currency: ${currency}`);
    }
  }

  // 5. Métodos de instancia (de mayor a menor importancia)
  /**
   * Suma otra instancia de Money a esta.
   *
   * @param other - Money a sumar.
   * @returns Nueva instancia con la suma.
   */
  add(other: Money): Money {
    return Money.sum(this, other);
  }

  /**
   * Formatea el valor como cadena.
   *
   * @returns Cadena con formato "<amount> <currency>".
   */
  format(): string {
    return `${this.amount.toFixed(2)} ${this.currency}`;
  }

  // 6. Getters y Setters
  /**
   * Indica si el valor es cero.
   */
  get isZero(): boolean {
    return this.amount === 0;
  }
}

// ================================================================================
// 10.2 Product: entidad con composición de Money.
// ================================================================================
export class Product {
  // 1. Propiedades estáticas
  private static readonly TAX_RATE = 0.21;

  // 2. Propiedades públicas
  public readonly id: string;
  public readonly name: string;
  public readonly price: Money;

  // 1. Constructores estáticos
  /**
   * Crea un producto a partir de datos primitivos.
   *
   * @param id - Identificador del producto.
   * @param name - Nombre del producto.
   * @param amount - Precio base.
   * @param currency - Moneda del precio (por defecto EUR).
   * @returns Nueva instancia de Product.
   */
  static create(id: string, name: string, amount: number, currency: Currency = 'EUR'): Product {
    return new Product(id, name, Money.from(amount, currency));
  }

  // 2. Constructor
  constructor(id: string, name: string, price: Money) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  // 3. Métodos estáticos
  /**
   * Calcula el precio con impuestos.
   *
   * @param price - Precio base.
   * @returns Nueva instancia de Money con el impuesto aplicado.
   */
  static withTax(price: Money): Money {
    return Money.from(price.amount * (1 + Product.TAX_RATE), price.currency);
  }

  // 4. Métodos privados
  /**
   * Comprueba que el nombre no esté vacío.
   *
   * @throws {Error} Si el nombre está vacío.
   */
  private validateName(): void {
    if (this.name.trim().length === 0) {
      throw Error('Product name is empty');
    }
  }

  // 5. Métodos de instancia
  /**
   * Devuelve el precio final con impuestos.
   *
   * @returns Nueva instancia de Money con el precio final.
   */
  getFinalPrice(): Money {
    this.validateName();
    return Product.withTax(this.price);
  }

  /**
   * Devuelve una descripción legible del producto.
   *
   * @returns Cadena con nombre y precio base.
   */
  describe(): string {
    return `${this.name} - ${this.price.format()}`;
  }

  // 6. Getters y Setters
  /**
   * Indica si el producto es gratuito.
   */
  get isFree(): boolean {
    return this.price.isZero;
  }
}

// ================================================================================
// 10.3 Cart: servicio que compone productos.
// ================================================================================
export class Cart {
  // 1. Propiedades estáticas
  private static readonly MAX_ITEMS = 100;

  // 2. Propiedades públicas
  public readonly items: Product[];

  // 1. Constructores estáticos
  /**
   * Crea un carrito vacío.
   *
   * @returns Nueva instancia de Cart sin productos.
   */
  static empty(): Cart {
    return new Cart([]);
  }

  // 2. Constructor
  constructor(items: Product[] = []) {
    this.items = items;
  }

  // 3. Métodos estáticos
  /**
   * Calcula el total de una lista de productos.
   *
   * @param items - Lista de productos.
   * @returns Money con el total (con impuestos).
   */
  static total(items: Product[]): Money {
    return items.reduce((acc, item) => acc.add(item.getFinalPrice()), Money.zero());
  }

  // 4. Métodos privados
  /**
   * Valida que no se supere el máximo de artículos.
   *
   * @throws {Error} Si el carrito está lleno.
   */
  private validateCapacity(): void {
    if (this.items.length >= Cart.MAX_ITEMS) {
      throw Error('Cart is full');
    }
  }

  // 5. Métodos de instancia
  /**
   * Añade un producto al carrito.
   *
   * @param product - Producto a añadir.
   * @throws {Error} Si el carrito está lleno.
   */
  add(product: Product): void {
    this.validateCapacity();
    this.items.push(product);
  }

  /**
   * Devuelve el total del carrito.
   *
   * @returns Money con el total.
   */
  getTotal(): Money {
    return Cart.total(this.items);
  }

  /**
   * Describe el contenido del carrito.
   *
   * @returns Cadena con una línea por producto.
   */
  describe(): string {
    return this.items.map((item) => item.describe()).join('\n');
  }

  // 6. Getters y Setters
  /**
   * Número de productos en el carrito.
   */
  get count(): number {
    return this.items.length;
  }

  /**
   * Indica si el carrito está vacío.
   */
  get isEmpty(): boolean {
    return this.items.length === 0;
  }
}

// ================================================================================
// 10.4 Instancia de ejemplo.
// ================================================================================
const laptop = Product.create('p1', 'Laptop', 1200, 'EUR');
const mouse = Product.create('p2', 'Mouse', 25, 'EUR');

const cart = Cart.empty();
cart.add(laptop);
cart.add(mouse);

console.log(cart.describe());
console.log(`Total: ${cart.getTotal().format()}`);
console.log(`Items: ${cart.count}`);
console.log({ cart });
