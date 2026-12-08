# Kancha · Frontend de reservas deportivas

Aplicación web para explorar canchas deportivas, consultar disponibilidad y gestionar reservas. Los clientes pueden crear y consultar sus reservas; el personal ADMIN puede gestionar los recursos del sistema.

Para levantar Angular junto con la API Spring Boot, consulta la [guía de ejecución y defensa](docs/GUIA_DEFENSA_ANGULAR.md). La [matriz de integración](docs/MATRIZ_INTEGRACION_ANGULAR.md) documenta las 52 operaciones de la API y la [verificación de requisitos y reglas](docs/VERIFICACION_RF_RN.md) detalla la cobertura funcional.

## Contenido

1. [Tecnologías](#tecnologías)
2. [Estructura](#estructura)
3. [Requisitos](#requisitos)
4. [Configuración de la API](#configuración-de-la-api)
5. [Ejecución local](#ejecución-local)
6. [Comandos disponibles](#comandos-disponibles)
7. [Publicar en GitHub](#publicar-en-github)
8. [Documentación relacionada](#documentación-relacionada)

## Tecnologías

- **Angular 22** y **TypeScript 6**.
- **Bootstrap 5** con estilos SCSS personalizados y hojas CSS por componente.
- **RxJS** y Angular Signals para reactividad y estado local.
- **HttpClient** con interceptores para JWT y errores de API.
- **Reactive Forms** para formularios.
- **Vitest** y **jsdom** para pruebas unitarias.
- **npm** como gestor de paquetes.

La aplicación usa `AppModule` y componentes Angular basados en NgModules; el área de administración se carga de forma diferida. No utiliza NgRx, Tailwind, Angular Material ni SSR.

## Estructura

```text
src/
├── app/
│   ├── components/       # Pantallas y formularios agrupados por área del sistema
│   │   ├── administracion/
│   │   ├── auth/
│   │   ├── cancha/
│   │   ├── horario-atencion/
│   │   ├── reserva/ y reserva-personal/
│   │   ├── cliente/ y usuario/
│   │   └── utileria/ y reserva-utileria/
│   ├── core/             # Guards, interceptores, validaciones y utilidades globales
│   ├── layout/           # Estructura y navegación general del sitio
│   ├── models/           # Modelos y tipos de la API
│   ├── services/         # Servicios HTTP y estado compartido
│   ├── shared/           # Componentes reutilizables
│   ├── app-module.ts     # Módulo raíz y providers
│   └── app-routing-module.ts
├── assets/imagenes/      # Imágenes de referencia de las disciplinas
├── environments/         # Configuración de API para desarrollo y producción
├── bootstrap.scss        # Importaciones SCSS de Bootstrap
└── styles.css            # Estilos globales
```

## Requisitos

- **Node.js 24.18** (versión utilizada en la guía del proyecto) y npm.
- La API Spring Boot disponible en `http://localhost:8080/api` para las funciones que requieren datos o autenticación.

## Configuración de la API

La URL base se define en `src/environments/api-local.ts` y es compartida por los entornos de desarrollo y producción:

```typescript
export const API_LOCAL = 'http://localhost:8080/api';
```

Si la API está en otra dirección o puerto, actualiza este valor antes de iniciar la aplicación. La configuración de desarrollo utiliza `environment.development.ts`; la compilación de producción utiliza `environment.ts`.

## Ejecución local

Desde la carpeta del frontend, instala las dependencias con el archivo de bloqueo y arranca el servidor:

```bash
npm ci
npm start
```

Abre [http://localhost:4200](http://localhost:4200). Angular recarga automáticamente la aplicación al guardar cambios.

Para ejecutar también el backend y preparar la base de datos local, sigue los pasos y variables de entorno de la [guía de ejecución](docs/GUIA_DEFENSA_ANGULAR.md). La API debe permitir solicitudes desde `http://localhost:4200`.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm start` | Inicia el servidor de desarrollo en `http://localhost:4200`. |
| `npm run build` | Compila la aplicación para producción en `dist/`. |
| `npm run watch` | Compila en modo desarrollo y observa cambios. |
| `npm test` | Ejecuta las pruebas unitarias con Vitest. |

El proyecto no define comandos `lint` ni `e2e` en `package.json`.

## Publicar en GitHub

Desde la carpeta raíz del frontend, configura el repositorio remoto y sube el proyecto a la rama `main`:

```bash
git remote add origin https://github.com/mauriandrey/SISTEMA-DE-RESERVA-CANCHAS-DEPORTIVAS.git
git branch -M main
git add .
git status
git commit -m "Agregar frontend del sistema de reservas"
git push -u origin main
```

`git add .` agrega los archivos del frontend respetando las exclusiones de `.gitignore`; no uses únicamente `git add README.md`, porque dejaría fuera el código fuente. Este proyecto ya tiene Git inicializado, así que no es necesario ejecutar `git init` de nuevo. Si el remoto `origin` ya existe, actualízalo con `git remote set-url origin https://github.com/mauriandrey/SISTEMA-DE-RESERVA-CANCHAS-DEPORTIVAS.git`. El repositorio de GitHub debe estar vacío para que el primer `push` funcione sin integrar historiales previos.

## Documentación relacionada

- [Guía de ejecución y defensa](docs/GUIA_DEFENSA_ANGULAR.md)
- [Matriz de integración Angular/API](docs/MATRIZ_INTEGRACION_ANGULAR.md)
- [Verificación de requisitos funcionales y reglas de negocio](docs/VERIFICACION_RF_RN.md)
- [Estado del frontend Angular](docs/ESTADO_FRONTEND_ANGULAR.md)
- [README del backend](../sistema_canchas_deportivas/README.md), si ambos repositorios están ubicados en la misma carpeta.
