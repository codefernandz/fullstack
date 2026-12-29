# Git y GitHub: laboratorio práctico

Laboratorio de ejercicios para aprender Git y GitHub desde cero: inicializar repositorios, versionar cambios, trabajar con ramas, resolver conflictos, crear tags y publicar proyectos en GitHub Pages. Los ejercicios se organizan por tema y cada uno conserva su propio README, historia y objetivos.

## Contenido del laboratorio

### Git

1. [Proyecto Omega](./git/01-evil-plan/): primer repositorio con un ejercicio de LuthorCorp. Editar un título y unas coordenadas, hacer `add` y `commit`, y practicar `restore` para deshacer cambios.
2. [La Legión del Mal](./git/02-legion-of-doom/README.md): documentación ficticia de una organización de villanos para practicar el control de versiones: planes, miembros, guaridas y expedientes.
3. [La Iniciativa Fénix](./git/03-phoenix-initiative/README.md): continuación del ejercicio anterior, entregada **sin `.git` propio**. Practica `git init`, ramas y merges, un conflicto de estado, tags y reglas de `.gitignore`.
4. [Asteroids](./git/04-claude-asteroids/README.md): clon del arcade **Asteroids** con HTML5 Canvas y JavaScript puro. Incluye un repositorio Git con remoto `origin` para practicar ramas, commits, push y tags.

### GitHub

5. [Portafolio](./github/portafolio-site/): plantilla web de portafolio personal con presentación tipo consola editorial, lista para publicar en GitHub Pages.
6. [Sitio Repositorio](./github/repository-site/): tablero de operaciones de la Legión del Mal, para practicar la publicación y presentación de un repositorio en GitHub.

## Cómo usar las prácticas

1. Entra en la carpeta de cada ejercicio.
2. Lee su `README.md` (y, cuando exista, el taller de `docs/`) antes de ejecutar comandos.
3. Sigue los pasos en orden. Cada ejercicio indica si debes ejecutar `git init` o si ya trae su propio repositorio.

Algunos ejercicios se entregan sin repositorio inicializado a propósito: inicialízalo solo cuando quieras empezar la práctica.

## Ejecutar las aplicaciones web

Los ejercicios de Git y GitHub que incluyen interfaz (`01-evil-plan`, `04-claude-asteroids`, `portafolio-site` y `repository-site`) son aplicaciones estáticas. Puedes abrir `index.html` directamente en el navegador o servir la carpeta con `npx`:

```bash
npx serve .
```

## Requisitos

- [Git](https://git-scm.com/downloads) instalado y configurado (`user.name` y `user.email`).
- Una cuenta de [GitHub](https://github.com/) para los ejercicios de publicación.
- Node.js y `npx` opcionales, solo para servir las páginas estáticas.
