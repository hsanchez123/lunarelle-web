# Lunarelle

Catálogo interactivo de amigurumis y detalles tejidos a mano en Lima, Perú. Desarrollado con React, Vite y Tailwind CSS v4. Consulta `GEMINI.md` antes de editar contenido o estilos para respetar la identidad y las reglas de la marca.

## Requisitos y desarrollo local

- Node.js compatible con Vite y ESLint: `^20.19.0`, `^22.13.0` o `>=24`.
- npm y las dependencias declaradas en `package-lock.json`.

```sh
npm ci
npm run dev
```

En PowerShell, si la política de ejecución bloquea `npm.ps1`, utiliza `npm.cmd` en lugar de `npm`.

## Scripts

| Comando | Función |
| --- | --- |
| `npm run dev` | Inicia el servidor local de Vite con recarga durante el desarrollo. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run lint` | Revisa los archivos JavaScript y JSX con ESLint. |
| `npm run preview` | Sirve localmente el contenido de `dist/`; ejecuta `build` primero. |

## Estructura

```text
index.html               Idioma y metadatos de la página
public/                  Recursos estáticos servidos sin transformación
src/
  assets/                Recursos importados, incluido logo.png
  components/            Cabecera, pie, tarjetas y modal de detalle
  data/products.json     Datos del catálogo
  pages/                 Inicio y catálogo
  App.jsx                Rutas, vista 404 y estado del modal
  App.css                Ajustes de animación para movimiento reducido
  index.css              Tailwind, fuentes y variables de la marca
  main.jsx               Entrada de React y BrowserRouter
```

## Editar el catálogo

Edita el arreglo de objetos en `src/data/products.json`. Para añadir un producto, copia uno existente y completa todos sus campos:

- `id`: identificador único y estable. Los placeholders actuales de las tarjetas y del modal eligen su ilustración según este valor; los nuevos identificadores usan una ilustración genérica.
- `name`, `shortDescription`, `fullDescription`: nombre y descripciones. La búsqueda compara estos tres campos, ignora mayúsculas, tildes y espacios al inicio y al final.
- `category`: las colecciones con filtro directo actualmente son `Colección Lunar` y `Criaturas Sagradas`. Una categoría nueva requiere revisar los filtros de `CatalogPage.jsx`.
- `price`: número en soles, sin símbolo de moneda y con punto decimal, por ejemplo `34.90`.
- `materials`: arreglo de textos; `processDetails`: explicación del proceso artesanal.
- `images`: arreglo de rutas previstas para fotografías. Las vistas actuales utilizan placeholders y todavía no muestran estas imágenes. Las rutas `/images/archivo.jpg` corresponden a archivos en `public/images/`.
- `isFeatured`: booleano; Inicio muestra los primeros cuatro productos destacados en el orden del JSON.
- `whatsappMessage`: mensaje contextual del producto; conserva el flujo de contacto existente al editarlo.

Mantén JSON válido: comillas dobles, booleanos sin comillas y sin comas finales. Comprueba los cambios en `/` y `/catalogo`, incluidos búsqueda, filtros y detalle. Ejecuta `npm run lint` y `npm run build` antes de entregar cambios.

## Configuración y pendientes

Los archivos `.env` y `.env.*` se excluyen de Git, salvo `.env.example`. Las variables expuestas por Vite con el prefijo `VITE_` son públicas: no deben contener secretos.

Falta un favicon de marca: se retiró el recurso de Vite. Añade `public/favicon.svg` con el isotipo de Lunarelle optimizado para 16 y 32 px (o un PNG cuadrado con fondo transparente) y declara su enlace en `index.html`. `src/assets/logo.png` contiene el logotipo completo con texto y márgenes amplios, por lo que no resulta adecuado directamente a ese tamaño.

Open Graph incluye título, descripción, tipo, nombre y configuración regional. `og:url` y `og:image` quedan pendientes del dominio definitivo y de una imagen social adecuada con URL pública absoluta.

Al desplegar, configura el hosting para servir `index.html` en las rutas del frontend, como `/catalogo`, porque se utiliza `BrowserRouter`. La vista 404 es del cliente; el código de estado HTTP depende del servidor.
