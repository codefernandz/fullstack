// EJERCICIO 03 - CODE SMELL

// ================================================================================
// En este ejercicio se presenta un diseño con BAJO ACOPLAMIENTO (Low Coupling)
// aplicando el principio de responsabilidad única (SRP) y priorizando la
// composición frente a la herencia.
//
// PROBLEMA ORIGINAL (Code Smell):
//  - En el ejercicio anterior (02) la jerarquía Person → User → UserSettings
//    acoplaba las tres clases: cualquier cambio en Person obligaba a tocar
//    User y UserSettings.
//  - UserSettings recibía y reenviaba datos de las clases superiores.
//  - Los métodos de UserSettings accedían a propiedades de Person y User,
//    creando dependencias transitivas.
//
// SOLUCIÓN (Bajo acoplamiento + SRP + composición):
//  1. Se separan las responsabilidades en tres piezas independientes:
//     - Person: datos personales.
//     - User: identidad de usuario y autenticación.
//     - Settings: configuración.
//  2. UserSettings COMPONE las tres piezas en lugar de heredar de ellas.
//  3. Cada pieza expone solo lo necesario; un cambio en Person ya no obliga
//     a modificar User ni Settings.
// ================================================================================

// Aplicando el principio de responsabilidad única
// Prioriza la composición frente a la herencia

export type Gender = 'M' | 'F';

// ==============================================================================
// Person: responsabilidad única → datos personales.
// ==============================================================================
export interface PersonProps {
  firstName: string;
  lastName: string;
  gender: Gender;
  birthdate: Date;
}

export class Person {
  public firstName: string;
  public lastName: string;
  public gender: Gender;
  public birthdate: Date;

  constructor({ firstName, lastName, gender, birthdate }: PersonProps) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.gender = gender;
    this.birthdate = birthdate;
  }

  /**
   * Devuelve el nombre completo de la persona.
   */
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

// ==============================================================================
// User: responsabilidad única → identidad de usuario y autenticación.
// ==============================================================================
export interface UserProps {
  email: string;
  role: string;
}

export class User {
  public email: string;
  public role: string;
  private lastAccess: Date;

  constructor({ email, role }: UserProps) {
    this.lastAccess = new Date();
    this.email = email;
    this.role = role;
  }

  /**
   * Verifica las credenciales del usuario.
   */
  checkCredentials(): boolean {
    return true;
  }

  /**
   * Devuelve la fecha del último acceso.
   */
  getLastAccess(): Date {
    return this.lastAccess;
  }
}

// ==============================================================================
// Settings: responsabilidad única → configuración.
// ==============================================================================
export interface SettingsProps {
  lastFolderOpen: string;
  workingDirectory: string;
}

export class Settings {
  public workingDirectory: string;
  public lastFolderOpen: string;

  constructor({ workingDirectory, lastFolderOpen }: SettingsProps) {
    this.workingDirectory = workingDirectory;
    this.lastFolderOpen = lastFolderOpen;
  }
}

// ==============================================================================
// UserSettings: composición de Person, User y Settings (sin herencia).
// ==============================================================================
export interface UserSettingsProps {
  birthdate: Date;
  email: string;
  gender: Gender;
  lastFolderOpen: string;
  firstName: string;
  lastName: string;
  role: string;
  workingDirectory: string;
}

/**
 * UserSettings compone Person, User y Settings.
 * No hereda de ninguna de ellas; delega cada responsabilidad en su pieza.
 * Bajo acoplamiento: solo depende de las interfaces públicas de las piezas.
 */
export class UserSettings {
  public person: Person;
  public user: User;
  public settings: Settings;

  constructor({
    firstName,
    lastName,
    gender,
    birthdate,
    email,
    role,
    workingDirectory,
    lastFolderOpen,
  }: UserSettingsProps) {
    this.person = new Person({ firstName, lastName, gender, birthdate });
    this.user = new User({ email, role });
    this.settings = new Settings({ workingDirectory, lastFolderOpen });
  }

  /**
   * Construye un perfil completo combinando datos de las tres piezas.
   * Al estar desacopladas, cada pieza expone solo lo necesario.
   */
  getProfile(): string {
    return [
      `Nombre: ${this.person.getFullName()}`,
      `Email: ${this.user.email}`,
      `Rol: ${this.user.role}`,
      `Género: ${this.person.gender}`,
      `Nacimiento: ${this.person.birthdate.toISOString().split('T')[0]}`,
      `Último acceso: ${this.user.getLastAccess().toISOString()}`,
      `Directorio: ${this.settings.workingDirectory}`,
      `Última carpeta: ${this.settings.lastFolderOpen}`,
    ].join('\n');
  }

  /**
   * Comprueba si el usuario es administrador.
   */
  isAdmin(): boolean {
    return this.user.role === 'Admin';
  }
}

// ==============================================================================
// Instancia de ejemplo.
// ==============================================================================
const userSettings = new UserSettings({
  birthdate: new Date('1993-09-11'),
  email: 'luis.fernandez@google.com',
  gender: 'M',
  lastFolderOpen: '/home',
  firstName: 'Luis',
  lastName: 'Fernandez',
  role: 'Admin',
  workingDirectory: '/usr/home',
});

console.log({ userSettings, credentials: userSettings.user.checkCredentials() });
console.log(userSettings.getProfile());
console.log('¿Es admin?', userSettings.isAdmin());
