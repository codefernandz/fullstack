// EJERCICIO 08

// ================================================================================
// En este ejercicio se refactoriza el diseño del ejercicio 07 aplicando:
//  1. DRY (Don't Repeat Yourself): se extraen helpers reutilizables para
//     logging y validación, evitando repetir lógica en varios métodos.
//
//  2. Composición sobre herencia: en lugar de la jerarquía
//     Person → User → UserSettings, cada objeto se compone de piezas
//     independientes (Person, AuthService, Storage, Notifier, Settings).
//
// Se conserva el comportamiento original: mismos datos, mismas operaciones
// (checkCredentials, save, load, notify, getSummary) y mismos resultados.
// ================================================================================

type Gender = 'M' | 'F';

// ================================================================================
// 8.1 DRY: helpers reutilizables
// ================================================================================
/**
 * Registra un mensaje de depuración con etiqueta de contexto.
 * Centraliza el logging repetido en los servicios (DRY).
 *
 * @param context - Etiqueta que identifica el origen del log.
 * @param message - Mensaje a registrar.
 */
function log(context: string, message: string): void {
  console.log(`[${context}] ${message}`);
}

/**
 * Valida una contraseña según la política de longitud mínima.
 * Centraliza la regla de validación para reutilizarla (DRY).
 *
 * @param password - Contraseña a validar.
 * @param minLength - Longitud mínima requerida (por defecto 6).
 * @returns `true` si la contraseña cumple la política.
 */
function isValidPassword(password: string, minLength = 6): boolean {
  return password.length >= minLength;
}

// ================================================================================
// 8.2 Composición: piezas independientes con una sola responsabilidad
// ================================================================================
interface PersonProps {
  firstName: string;
  lastName: string;
  gender: Gender;
  birthdate: Date;
}

/**
 * Person: responsabilidad única → datos personales y formato de nombre.
 */
export class Person {
  constructor(
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly gender: Gender,
    public readonly birthdate: Date
  ) {}

  /**
   * Devuelve el nombre completo de la persona.
   * Responsabilidad: formato de datos personales.
   */
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

interface UserProps extends PersonProps {
  email: string;
}

/**
 * User: responsabilidad única → identidad de usuario (email).
 * Compone Person en lugar de heredar de ella.
 */
export class User {
  public readonly person: Person;
  public readonly email: string;
  public lastAccess: Date;

  constructor({ firstName, lastName, gender, birthdate, email }: UserProps) {
    this.person = new Person(firstName, lastName, gender, birthdate);
    this.email = email;
    this.lastAccess = new Date();
  }

  /**
   * Delega el formato del nombre completo en Person.
   */
  getFullName(): string {
    return this.person.getFullName();
  }
}

/**
 * AuthService: responsabilidad única → autenticación y bloqueo de cuenta.
 * Compone el usuario en lugar de heredar de él.
 */
export class AuthService {
  private failedAttempts = 0;
  private readonly maxFailedAttempts = 3;

  constructor(private readonly user: User) {}

  /**
   * Verifica las credenciales del usuario.
   * Usa el helper `isValidPassword` (DRY) y registra el resultado con `log`.
   *
   * @param password - Contraseña a verificar.
   * @returns `true` si las credenciales son válidas.
   */
  checkCredentials(password: string): boolean {
    if (!isValidPassword(password)) {
      this.failedAttempts++;
      log('AuthService', `Intento fallido (${this.failedAttempts}) para ${this.user.email}`);
      return false;
    }
    this.failedAttempts = 0;
    this.user.lastAccess = new Date();
    log('AuthService', `Credenciales válidas para ${this.user.email}`);
    return true;
  }

  /**
   * Indica si la cuenta está bloqueada por demasiados intentos fallidos.
   */
  isLocked(): boolean {
    return this.failedAttempts >= this.maxFailedAttempts;
  }
}

/**
 * Settings: responsabilidad única → preferencias de configuración.
 */
export class Settings {
  private settings: Record<string, string> = {};

  constructor(
    public workingDirectory: string,
    public lastOpenFolder: string,
    public theme: string,
    public language: string
  ) {}

  /**
   * Cambia una preferencia de configuración.
   */
  update(key: string, value: string): void {
    this.settings[key] = value;
  }

  /**
   * Obtiene una preferencia de configuración.
   */
  get(key: string): string | undefined {
    return this.settings[key];
  }
}

/**
 * Storage: responsabilidad única → persistencia de configuración.
 */
export class Storage {
  constructor(private readonly user: User) {}

  /**
   * Persiste la configuración en disco.
   */
  save(): void {
    log('Storage', `Guardando configuración de ${this.user.email}...`);
  }

  /**
   * Carga la configuración desde disco.
   */
  load(): void {
    log('Storage', `Cargando configuración de ${this.user.email}...`);
  }
}

/**
 * Notifier: responsabilidad única → notificaciones al usuario.
 */
export class Notifier {
  constructor(private readonly user: User) {}

  /**
   * Envía una notificación al usuario.
   */
  notify(message: string): void {
    log('Notifier', `Notificando a ${this.user.getFullName()}: ${message}`);
  }
}

// ================================================================================
// 8.3 Composición: UserSettings se compone de piezas (sin herencia)
// ================================================================================
interface UserSettingsProps extends UserProps {
  workingDirectory: string;
  lastOpenFolder: string;
  theme: string;
  language: string;
  role: string;
}

/**
 * UserSettings: ahora compone User, AuthService, Settings, Storage y Notifier.
 * No hereda de User ni de Person; delega cada responsabilidad en su pieza.
 */
export class UserSettings {
  public readonly user: User;
  public readonly auth: AuthService;
  public readonly settings: Settings;
  public readonly storage: Storage;
  public readonly notifier: Notifier;
  public readonly role: string;

  constructor({ workingDirectory, lastOpenFolder, theme, language, role, ...personProps }: UserSettingsProps) {
    this.user = new User(personProps);
    this.auth = new AuthService(this.user);
    this.settings = new Settings(workingDirectory, lastOpenFolder, theme, language);
    this.storage = new Storage(this.user);
    this.notifier = new Notifier(this.user);
    this.role = role;
  }

  /**
   * Delegación a Settings.
   */
  updateSetting(key: string, value: string): void {
    this.settings.update(key, value);
  }

  /**
   * Delegación a Storage.
   */
  save(): void {
    this.storage.save();
  }

  /**
   * Delegación a Storage.
   */
  load(): void {
    this.storage.load();
  }

  /**
   * Delegación a Notifier.
   */
  notify(message: string): void {
    this.notifier.notify(message);
  }

  /**
   * Delegación a AuthService.
   */
  checkCredentials(password: string): boolean {
    return this.auth.checkCredentials(password);
  }

  /**
   * Devuelve un resumen de la configuración actual.
   * Responsabilidad: presentación de datos.
   */
  getSummary(): string {
    return [
      `Usuario: ${this.user.getFullName()} <${this.user.email}>`,
      `Rol: ${this.role}`,
      `Directorio: ${this.settings.workingDirectory}`,
      `Última carpeta: ${this.settings.lastOpenFolder}`,
      `Tema: ${this.settings.theme}`,
      `Idioma: ${this.settings.language}`,
    ].join('\n');
  }
}

// ================================================================================
// 8.4 Instancia de ejemplo (mismo comportamiento que el ejercicio 07)
// ================================================================================
const userSettings = new UserSettings({
  workingDirectory: '/user/home',
  lastOpenFolder: '/home',
  theme: 'dark',
  language: 'es',
  role: 'Admin',
  email: 'luis.fernandez@dev.com',
  firstName: 'Luis',
  lastName: 'Fernandez',
  gender: 'M',
  birthdate: new Date('1993-09-11'),
});

userSettings.updateSetting('fontSize', '14');
userSettings.save();
userSettings.load();
userSettings.notify('Bienvenido de nuevo');
console.log(userSettings.checkCredentials('secret123'));
console.log(userSettings.getSummary());
console.log({ userSettings });
