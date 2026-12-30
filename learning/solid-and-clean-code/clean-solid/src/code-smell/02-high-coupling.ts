// EJERCICIO 02 - CODE SMELL

// ================================================================================
// En este ejercicio se presenta un diseño con ALTO ACOPLAMIENTO (High Coupling)
// y sin aplicar el principio de responsabilidad única (SRP).
//
// PROBLEMA ORIGINAL (Code Smell):
//  - UserSettings depende de toda la cadena Person → User → UserSettings.
//  - Un cambio en Person obliga a modificar User y UserSettings.
//  - UserSettings recibe y reenvía los datos de Person y User.
//  - Los métodos de UserSettings acceden a propiedades de Person y User,
//    creando dependencias transitivas entre las tres clases.
//
// QUÉ EVIDENCIA EL EJEMPLO:
//  - La herencia encadena tres niveles y acopla el estado de las tres clases.
//  - Cualquier cambio en la jerarquía obliga a tocar UserSettings.
//  - El diseño se mantiene así intencionadamente para mostrar el smell.
// ================================================================================

// No aplicando el principio de responsabilidad única (SRP)
// Alto Acoplamiento

export type Gender = 'M' | 'F';

// ==============================================================================
// Person: datos personales básicos.
// ==============================================================================
export class Person {
  constructor(
    public firstName: string,
    public lastName: string,
    public gender: Gender,
    public birthdate: Date
  ) {}

  /**
   * Devuelve el nombre completo.
   */
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

// ==============================================================================
// User: datos de usuario + credenciales.
// ==============================================================================
export class User extends Person {
  constructor(
    public email: string,
    public role: string,
    private lastAccess: Date,
    firstName: string,
    lastName: string,
    gender: Gender,
    birthdate: Date
  ) {
    super(firstName, lastName, gender, birthdate);
    this.lastAccess = new Date();
  }

  /**
   * Verifica las credenciales del usuario.
   * NOTA (SRP): la autenticación no debería vivir en la entidad User.
   */
  checkCredentials(): boolean {
    return true;
  }

  /**
   * Devuelve la fecha del último acceso.
   * NOTA (acoplamiento): UserSettings depende de este método para
   * mostrar información que pertenece a User.
   */
  getLastAccess(): Date {
    return this.lastAccess;
  }
}

// ==============================================================================
// UserSettings: datos de usuario + configuración.
// ==============================================================================
/**
 * UserSettings hereda de User y recibe todos los datos de Person y User.
 * Esto evidencia el alto acoplamiento: cualquier cambio en la jerarquía
 * obliga a modificar esta clase.
 */
export class UserSettings extends User {
  constructor(
    public workingDirectory: string,
    public lastFolderOpen: string,
    email: string,
    role: string,
    firstName: string,
    lastName: string,
    gender: Gender,
    birthdate: Date
  ) {
    super(email, role, new Date(), firstName, lastName, gender, birthdate);
  }

  /**
   * Construye un perfil completo combinando datos de Person, User y Settings.
   * NOTA (acoplamiento): este método conoce y depende de propiedades de las
   * tres clases de la jerarquía.
   */
  getProfile(): string {
    return [
      `Nombre: ${this.getFullName()}`,
      `Email: ${this.email}`,
      `Rol: ${this.role}`,
      `Género: ${this.gender}`,
      `Nacimiento: ${this.birthdate.toISOString().split('T')[0]}`,
      `Último acceso: ${this.getLastAccess().toISOString()}`,
      `Directorio: ${this.workingDirectory}`,
      `Última carpeta: ${this.lastFolderOpen}`,
    ].join('\n');
  }

  /**
   * Cambia el rol del usuario.
   * NOTA (acoplamiento): UserSettings modifica una propiedad de User,
   * lo que evidencia que la jerarquía está fuertemente acoplada.
   */
  updateRole(newRole: string): void {
    this.role = newRole;
  }

  /**
   * Comprueba si el usuario es administrador.
   * NOTA (acoplamiento): depende del valor de `role` de User.
   */
  isAdmin(): boolean {
    return this.role === 'Admin';
  }
}

// ==============================================================================
// Instancia de ejemplo.
// ==============================================================================
const userSettings = new UserSettings(
  '/urs/home',
  '/development',
  'luis.fernandez@google.com',
  'Admin',
  'Luis',
  'Fernandez',
  'M',
  new Date('1985-10-21')
);

console.log({ userSettings, credentials: userSettings.checkCredentials() });
console.log(userSettings.getProfile());
console.log('¿Es admin?', userSettings.isAdmin());

userSettings.updateRole('User');
console.log('¿Es admin tras cambio?', userSettings.isAdmin());
