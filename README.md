# 🚀 Eduardo Poveda Benavides — Portafolio Profesional

> Sitio web de presentación personal para vender mi perfil profesional al mercado de IT — específicamente a reclutadores de Data, Automation y Finance Operations.

Portafolio web moderno, responsive y animado construido con Next.js 16, TypeScript, Tailwind CSS y shadcn/ui. Diseñado para destacar mi trayectoria como **Accounts Payable Analyst** y mi transición hacia **Data & Process Automation Engineering**.

🔗 **Demo en vivo:** `https://TU_USUARIO.github.io/TU_REPOSITORIO/`

---

## ✨ Características

- 🎨 **Diseño dark-first** con paleta esmeralda/ámbar sobre slate profundo — profesional y moderno
- 📱 **100% responsive** — mobile-first, optimizado para móvil, tablet y escritorio
- 🌗 **Modo claro/oscuro** con toggle persistente (next-themes)
- ⚡ **Animaciones fluidas** con Framer Motion (scroll reveal, stagger, hover effects)
- 🧭 **Navegación inteligente** con scroll-spy (resalta la sección activa) y menú hamburguesa en móvil
- 📝 **Formulario de contacto** validado que abre el cliente de correo con todo prellenado (funciona en GitHub Pages, sin backend)
- 📄 **CV descargable** directamente desde el sitio
- 🔍 **SEO optimizado** con metadata, OpenGraph y Twitter Cards
- ♿ **Accesible** — HTML semántico, ARIA labels, navegación por teclado
- 🚀 **Despliegue automático** en GitHub Pages vía GitHub Actions

---

## 📋 Secciones del Sitio

| Sección | Descripción |
|---------|-------------|
| **Hero** | Nombre, rol animado rotante, badge de disponibilidad, estadísticas clave y CTAs |
| **About** | Narrativa de transición finanzas → automatización + quick facts |
| **Skills** | 6 categorías de habilidades con badges de nivel (Core / Advanced / Learning) |
| **Experience** | Timeline vertical con Roche y Accenture + badges de métricas |
| **Achievements** | 4 logros destacados con métricas (80% backlog, 30% tiempo, etc.) |
| **Education** | Universidad Fidélitas (en progreso, 74%) y Universidad de Costa Rica |
| **Contact** | Formulario validado que abre tu cliente de correo + datos de contacto |
| **Footer** | Navegación, enlaces sociales y botón "Back to top" |

---

## 🛠️ Stack Tecnológico

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router · Static Export)
- **Lenguaje:** TypeScript 5
- **Estilos:** Tailwind CSS 4 + [shadcn/ui](https://ui.shadcn.com/)
- **Animaciones:** Framer Motion
- **Formularios:** React Hook Form + Zod
- **Temas:** next-themes
- **Iconos:** Lucide React
- **Fuentes:** Geist Sans & Geist Mono
- **Despliegue:** GitHub Pages (vía GitHub Actions)

---

## 🚀 Puesta en marcha (desarrollo local)

### Requisitos previos

- [Bun](https://bun.sh/) (recomendado) o Node.js 18.17+

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/TU_REPOSITORIO.git
cd TU_REPOSITORIO

# Instalar dependencias
bun install
```

### Ejecutar en desarrollo

```bash
bun run dev
```

El sitio estará disponible en `http://localhost:3000`

> 💡 En desarrollo local **no** se aplica `basePath`, así que los enlaces y assets funcionan en la raíz. El `basePath` se activa automáticamente solo en el build de producción dentro de GitHub Actions.

---

## 🌐 Despliegue en GitHub Pages

El proyecto ya está configurado para desplegarse automáticamente. Solo necesitas:

### 1. Sube el código a GitHub

```bash
git init
git add .
git commit -m "Portafolio profesional listo para GitHub Pages"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

> ⚠️ El repositorio debe ser **público** (GitHub Pages gratis requiere repo público).

### 2. Activa GitHub Pages

1. Entra a tu repositorio → pestaña **Settings** → menú lateral **Pages**
2. En **"Build and deployment"** → **Source**, selecciona **"GitHub Actions"**

### 3. Listo 🎉

El workflow `.github/workflows/deploy.yml` se ejecuta automáticamente con cada push a `main`. En ~2 minutos tu sitio estará en:

```
https://TU_USUARIO.github.io/TU_REPOSITORIO/
```

Puedes ver el progreso en la pestaña **Actions** del repositorio.

### ¿Cómo funciona el `basePath` automáticamente?

`next.config.ts` lee la variable `GITHUB_REPOSITORY` (que GitHub Actions inyecta automáticamente en formato `usuario/repo`). Si existe y estamos en build de producción, añade `basePath: "/repo"` automáticamente. **No tienes que configurar nada manualmente.**

---

## 📁 Estructura del proyecto

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml              # 🚀 Workflow de despliegue a GitHub Pages
├── public/
│   ├── .nojekyll                   # Evita que Pages ignore la carpeta _next/
│   └── Eduardo_Poveda_CV.pdf       # CV descargable
├── src/
│   ├── app/
│   │   ├── globals.css             # Estilos globales + tema
│   │   ├── layout.tsx              # Layout raíz + metadata SEO
│   │   └── page.tsx                # Página principal (composición)
│   ├── components/
│   │   ├── portfolio/              # Secciones del portafolio
│   │   │   ├── navbar.tsx
│   │   │   ├── hero.tsx
│   │   │   ├── about.tsx
│   │   │   ├── skills.tsx
│   │   │   ├── experience.tsx
│   │   │   ├── achievements.tsx
│   │   │   ├── education.tsx
│   │   │   ├── contact.tsx
│   │   │   ├── footer.tsx
│   │   │   └── section-heading.tsx
│   │   ├── theme-provider.tsx
│   │   ├── theme-toggle.tsx
│   │   └── ui/                     # Componentes shadcn/ui
│   └── lib/
│       ├── portfolio-data.ts       # ⭐ Toda la info del CV (editar aquí)
│       └── utils.ts                # cn() + assetPath() helper
├── next.config.ts                  # Static export + basePath automático
├── package.json
└── README.md
```

---

## ✏️ Personalización

Todo el contenido del portafolio está centralizado en un solo archivo:

```
src/lib/portfolio-data.ts
```

Edita ese archivo para actualizar experiencia, skills, logros, educación, datos de contacto, etc. Los cambios se reflejarán en todo el sitio automáticamente.

### Cambiar el CV descargable

Reemplaza `public/Eduardo_Poveda_CV.pdf` con tu versión más reciente (mantén el mismo nombre, o actualiza las referencias en `navbar.tsx` y `hero.tsx`).

### Cambiar el email de destino del formulario

Edita el campo `email` en `src/lib/portfolio-data.ts`. El formulario abre el cliente de correo del visitante con todo prellenado hacia esa dirección.

---

## 📊 Destacados del perfil

- 🏆 **80%** de un backlog de 7,000 facturas en SAP eliminado en una semana mediante scripting de automatización
- ⏱️ **30%** de tiempo de proceso reducido en Accenture con plantillas Excel automatizadas (Power Query + macros)
- 🛠️ Herramienta QA en Python construida desde cero para monitorear la precisión de posting de facturas
- 🌍 Soporte AP multirregional (NORAM & EMEA) como profesional bilingüe (Español nativo / Inglés B2)

---

## 📞 Contacto

- 📧 **Email:** edupove24@gmail.com
- 📱 **Teléfono:** +506 8819-0674
- 💼 **LinkedIn:** [eduardo-poveda-benavides](https://linkedin.com/in/eduardo-poveda-benavides)
- 📍 **Ubicación:** San José, Costa Rica

---

## 📄 Licencia

Este proyecto es de uso personal. Siéntete libre de usar la estructura y el diseño como inspiración para tu propio portafolio.

---

<div align="center">

**Hecho con ❤️ usando Next.js & Tailwind CSS**

</div>
