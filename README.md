# Lab 11 — Web Components Dashboard

Dashboard interactivo construido con **Web Components nativos** (sin frameworks). Muestra una tarjeta de usuario, el clima en tiempo real y una insignia de advertencia reactiva, todo dentro de un diseño tipo dark-tech.

---

## Componentes

| Componente | Tag | Descripción |
|---|---|---|
| `UserDashboard` | `<user-dashboard>` | Contenedor principal. Captura el evento `greet` de `UserCard` y lo reenvía al badge. |
| `UserCard` | `<user-card>` | Muestra avatar, nombre y rol del usuario. El botón *Saludar* dispara un `CustomEvent` que burbujea. |
| `WeatherTime` | `<weather-time>` | Consulta la API de clima (goweather.xyz) para Liberia, Guanacaste. Muestra temperatura y descripción. |
| `WarningBadge` | `<warning-badge>` | Insignia con efecto industrial (franjas + glow neón). Reacciona al atributo `pulsing` y `message`. |

Todos los componentes usan **Shadow DOM** con `adoptedStyleSheets` para encapsulación total de estilos.

---

## Requisitos

- Node.js 18+
- pnpm 10+

```bash
npm install -g pnpm   # si no tienes pnpm
pnpm install
```

---

## Scripts

| Comando | Acción |
|---|---|
| `pnpm dev` | Levanta el servidor local con live-reload y abre el navegador |
| `pnpm deploy` | Publica la carpeta `src/` en GitHub Pages |

```bash
pnpm dev
```

El servidor abre en `http://localhost:<puerto>` (el puerto se asigna automáticamente).

---

## Estructura

```
lab11_multimedios/
├── src/
│   ├── assets/
│   │   └── avatar.jpg          # Avatar local del usuario
│   ├── components/
│   │   ├── UserCard/
│   │   │   ├── UserCard.js
│   │   │   └── UserCard.css
│   │   ├── UserDashboard/
│   │   │   ├── UserDashboard.js
│   │   │   └── UserDashboard.css
│   │   ├── WarningBadge/
│   │   │   ├── WarningBadge.js
│   │   │   └── WarningBadge.css
│   │   └── WetherTime/
│   │       ├── WetherTime.js
│   │       └── WetherTime.css
│   ├── index.html
│   ├── index.css
│   └── main.js
└── package.json
```

---

## Tecnologías

- **Web Components** — Custom Elements v1, Shadow DOM, Constructable Stylesheets
- **ES Modules** — importación nativa sin bundler
- **servor** — servidor de desarrollo con live-reload
- **Google Fonts** — Orbitron (display/tech) + Outfit (texto general)
- **goweather.xyz** — API pública de clima (sin API key)
