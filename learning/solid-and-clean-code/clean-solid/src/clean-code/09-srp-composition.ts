// EJERCICIO 09

// ================================================================================
// En este ejercicio se aplica:
//  1. Principio de responsabilidad única (SRP): cada clase tiene una única
//     razón para cambiar (elemento HTML, atributos, eventos, composición).
//  2. Composición sobre herencia: InputElement se compone de HtmlElement,
//     InputAttributes e InputEvents en lugar de heredar de ellos.
// ================================================================================

type HtmlType = 'input' | 'select' | 'textarea' | 'radio';

// ================================================================================
// 9.1 HtmlElement: responsabilidad única → representación del elemento HTML.
// ================================================================================
export class HtmlElement {
  constructor(
    public readonly id: string,
    public readonly type: HtmlType
  ) {}
}

// ================================================================================
// 9.2 InputAttributes: responsabilidad única → atributos del input.
// ================================================================================
export class InputAttributes {
  constructor(
    public value: string,
    public readonly placeholder: string
  ) {}
}

// ================================================================================
// 9.3 InputEvents: responsabilidad única → eventos/comportamiento del input.
// ================================================================================
export class InputEvents {
  private active = false;

  /**
   * Enfoca el input y lo marca como activo.
   */
  setFocus(): void {
    this.active = true;
  }

  /**
   * Obtiene el valor actual del input.
   * (En un entorno real leería del DOM; aquí devuelve el estado interno).
   */
  getValue(): string {
    return '';
  }

  /**
   * Indica si el input está activo.
   */
  isActive(): boolean {
    return this.active;
  }

  /**
   * Elimina el valor del input.
   */
  removeValue(): void {
    // lógica para limpiar el valor
  }
}

// ================================================================================
// 9.4 InputElement: composición de las piezas anteriores (sin herencia).
// ================================================================================
/**
 * InputElement compone HtmlElement, InputAttributes e InputEvents.
 * No hereda de ninguna de ellas; delega cada responsabilidad en su pieza.
 */
export class InputElement {
  public readonly htmlElement: HtmlElement;
  public readonly inputAttributes: InputAttributes;
  public readonly inputEvents: InputEvents;

  constructor(value: string, placeholder: string, id: string) {
    this.htmlElement = new HtmlElement(id, 'input');
    this.inputAttributes = new InputAttributes(value, placeholder);
    this.inputEvents = new InputEvents();
  }

  /**
   * Enfoca el input delegando en InputEvents.
   */
  focus(): void {
    this.inputEvents.setFocus();
  }

  /**
   * Obtiene el valor del input.
   */
  getValue(): string {
    return this.inputAttributes.value;
  }

  /**
   * Limpia el valor del input.
   */
  clear(): void {
    this.inputAttributes.value = '';
    this.inputEvents.removeValue();
  }

  /**
   * Indica si el input está activo.
   */
  isActive(): boolean {
    return this.inputEvents.isActive();
  }
}

// ================================================================================
// 9.5 Instancia de ejemplo.
// ================================================================================
const nameField = new InputElement('Fernando', 'Enter first name', 'txtName');

nameField.focus();
console.log(nameField.getValue());
console.log(nameField.isActive());
nameField.clear();
console.log(nameField.getValue());

console.log({ nameField });
