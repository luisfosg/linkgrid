# LinkGrid

Galería visual de enlaces personales construida con **Astro + React + Tailwind CSS**, sincronizada desde una base de datos de **Notion** en build time.

## ✨ Funcionalidades

- 🔗 Muestra links desde una base de datos de Notion (100+ items)
- 🔍 Búsqueda en tiempo real por título, URL o categorías
- 🏷️ Filtro por categorías (tags) con colores desde Notion
- 📊 Contador de resultados y categorías seleccionadas
- ⚡ Sitio estático generado en build time (SSG)
- 🎨 UI responsive con Tailwind CSS

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | [Astro](https://astro.build) 4.x |
| UI | [React](https://react.dev) 18 + [Tailwind CSS](https://tailwindcss.com) 3 |
| Datos | [Notion API](https://developers.notion.com) (`@notionhq/client`) |
| Package manager | pnpm 9 |

## Requisitos

- Node.js 18+
- pnpm 9
- Una integración de Notion (token) + base de datos compartida

## Setup

```bash
# 1. Clonar
git clone git@github.com:luisfosg/linkgrid.git
cd linkgrid

# 2. Instalar dependencias
pnpm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tu NOTION_TOKEN y NOTION_DATABASE_ID

# 4. Iniciar dev server
pnpm dev
```

### Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `NOTION_TOKEN` | Token de integración de Notion (crear en [my-integrations](https://www.notion.so/my-integrations)) |
| `NOTION_DATABASE_ID` | ID de la base de datos (de la URL de tu DB en Notion) |

## Scripts

| Comando | Descripción |
|---------|-------------|
| `pnpm dev` | Inicia servidor de desarrollo en `localhost:4321` |
| `pnpm build` | Genera sitio estático en `dist/` |
| `pnpm preview` | Previsualiza el build localmente |

## Estructura

```
src/
├── components/
│   ├── LinksApp.tsx       # Orquestador (búsqueda + filtros + grilla)
│   ├── SearchBar.tsx      # Barra de búsqueda
│   ├── CategoryFilter.tsx # Filtro de categorías (pills)
│   ├── LinkGrid.tsx       # Grilla de links
│   └── LinkCard.tsx       # Tarjeta individual
├── layouts/
│   └── Layout.astro       # Layout base HTML
├── lib/
│   ├── notion.ts          # Cliente Notion API (fetch + tipos)
│   └── colors.ts          # Paleta de colores para tags
└── pages/
    └── index.astro        # Página principal (SSG)
```

## Base de datos de Notion

La DB debe tener estas columnas:

| Columna | Tipo | Descripción |
|---------|------|-------------|
| `Titulo` | title | Nombre del link |
| `Link` | url | URL del sitio |
| `Tags` | multi_select | Categorías (se muestran como pills de colores) |
| `Fecha` | created_time | Fecha de creación (auto) |

## Licencia

MIT
