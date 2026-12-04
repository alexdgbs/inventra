# Inventra

Inventra es un marketplace de servicios profesionales: un catálogo donde se
exploran servicios por categoría, se busca por texto, se ven los detalles y
tarifas de cada servicio y se puede enviar una solicitud de contacto. El
administrador gestiona servicios, categorías y solicitudes desde un panel.

- **Demo en vivo:** https://inventra-seven-xi.vercel.app
- **Stack:** React 19 + Vite (web), Express 5 + Prisma 6 + PostgreSQL (API)

## Estructura del monorepo

```text
apps/
  web/   # React 19 + Vite + React Router. Se despliega en Vercel.
  api/   # Express 5 + Prisma + PostgreSQL. Se despliega en Render.
compose.yaml  # Solo para la base de datos local (PostgreSQL en Docker).
```

## Desarrollo local

Requisitos: Node.js 20+ y Docker (para la base de datos local).

```bash
npm ci
docker compose up -d
```

Crea a mano los archivos de variables de entorno (no hay archivo de
ejemplo en el repo):

`apps/api/.env`:

| Variable | Para qué |
| --- | --- |
| `DATABASE_URL` | Conexión a PostgreSQL (local: la de `docker compose up -d`). |
| `JWT_SECRET` | Secreto para firmar las sesiones (mínimo 32 caracteres, genera uno propio). |
| `CORS_ORIGIN` | Orígenes permitidos para el front, separados por comas (`http://localhost:5173`). |
| `PORT` | Puerto de la API (opcional, por defecto `4000`). |
| `ADMIN_USERNAME` | Usuario administrador inicial que crea el seed. |
| `ADMIN_PASSWORD` | Contraseña de ese administrador (el seed la exige para crearlo). |

`apps/web/.env`:

| Variable | Para qué |
| --- | --- |
| `VITE_API_URL` | URL base de la API en desarrollo (`http://localhost:4000`; en producción la web usa el proxy `/api` de Vercel). |
| `VITE_USD_MXN_RATE` | Tasa estimada de conversión MXN por USD (por defecto `17`). |

Nunca subas el `.env` real: contiene secretos.

Después:

```bash
npm run db:migrate   # crea las tablas en la base de datos local
npm run db:seed      # crea el usuario administrador y el catálogo de ejemplo
npm run dev          # web en http://localhost:5173 y API en http://localhost:4000
```

El seed exige `ADMIN_PASSWORD` para crear el administrador inicial (si el
usuario ya existe, no se vuelve a crear).

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Web y API a la vez. |
| `npm run dev:web` / `npm run dev:api` | Solo una parte. |
| `npm run build` | Compila la web. |
| `npm run lint` | ESLint en web y API. |
| `npm run test` | Tests de web y API (Vitest). |
| `npm run db:generate` | Regenera el cliente de Prisma. |
| `npm run db:migrate` | Migraciones en desarrollo. |
| `npm run db:deploy` | Migraciones en producción. |
| `npm run db:seed` | Catálogo inicial de ejemplo. |
| `npm run start` | Arranca la API. |

## Despliegue

- **Web:** Vercel (`apps/web`).
- **API:** Render (`apps/api`), con PostgreSQL gestionado.

## Catálogo de demostración

Los servicios del catálogo son **datos de ejemplo**: servicios genéricos
(por ejemplo, "Diseño de identidad" o "Tienda en línea"), sin clientes,
reseñas ni proveedores reales.

## Conversión de moneda

El catálogo muestra los precios en MXN o USD. La conversión a USD usa la
tasa configurable `VITE_USD_MXN_RATE` (por defecto `17`) y se presenta en
la web como una conversión estimada: la tasa no se actualiza sola y puede
quedar desfasada.
