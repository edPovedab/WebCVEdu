# 🚀 Eduardo Poveda Benavides — Portafolio Profesional

> Sitio web de presentación personal para vender mi perfil profesional al mercado de IT — específicamente a reclutadores de Data, Automation y Finance Operations.

Portafolio web moderno, responsive y animado construido con Next.js 16, TypeScript, Tailwind CSS y shadcn/ui. Diseñado para destacar mi trayectoria como **Accounts Payable Analyst** y mi transición hacia **Data & Process Automation Engineering**.

---

## ✨ Características

- 🎨 **Diseño dark-first** con paleta esmeralda/ámbar sobre slate profundo — profesional y moderno
- 📱 **100% responsive** — mobile-first, optimizado para móvil, tablet y escritorio
- 🌗 **Modo claro/oscuro** con toggle persistente (next-themes)
- ⚡ **Animaciones fluidas** con Framer Motion (scroll reveal, stagger, hover effects)
- 🧭 **Navegación inteligente** con scroll-spy (resalta la sección activa) y menú hamburguesa en móvil
- 📝 **Formulario de contacto** validado con react-hook-form + zod y API endpoint
- 📄 **CV descargable** directamente desde el sitio
- 🔍 **SEO optimizado** con metadata, OpenGraph y Twitter Cards
- ♿ **Accesible** — HTML semántico, ARIA labels, navegación por teclado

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
| **Contact** | Formulario validado + tarjeta con datos de contacto |
| **Footer** | Navegación, enlaces sociales y botón "Back to top" |

---

## 🛠️ Stack Tecnológico

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Lenguaje:** TypeScript 5
- **Estilos:** Tailwind CSS 4 + [shadcn/ui](https://ui.shadcn.com/)
- **Animaciones:** Framer Motion
- **Formularios:** React Hook Form + Zod
- **Temas:** next-themes
- **Iconos:** Lucide React
- **Fuentes:** Geist Sans & Geist Mono

---

## 🚀 Puesta en marcha

### Requisitos previos

- [Node.js](https://nodejs.org/) 18.17+ o [Bun](https://bun.sh/)
- Un gestor de paquetes: npm, yarn, pnpm o bun

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/TU_REPOSITORIO.git
cd TU_REPOSITORIO

# Instalar dependencias (elige uno)
bun install      # recomendado
# o
npm install
```

### Ejecutar en desarrollo

```bash
bun run dev      # recomendado
# o
npm run dev
```

El sitio estará disponible en `http://localhost:3000`

### Construir para producción

```bash
bun run build
bun run start
# o
npm run build
npm run start
```

---

## 📁 Estructura del proyecto

```
.
├── public/
│   └── Eduardo_Poveda_CV.pdf      # CV descargable
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts   # API del formulario de contacto
│   │   ├── globals.css            # Estilos globales + tema
│   │   ├── layout.tsx             # Layout raíz + metadata SEO
│   │   └── page.tsx               # Página principal (composición)
│   ├── components/
│   │   ├── portfolio/             # Secciones del portafolio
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
│   │   └── ui/                    # Componentes shadcn/ui
│   └── lib/
│       ├── portfolio-data.ts      # ⭐ Toda la info del CV (editar aquí)
│       └── utils.ts
├── package.json
└── README.md
```

---

## ✏️ Personalización

Todo el contenido del portafolio está centralizado en un solo archivo:

```
src/lib/portfolio-data.ts
```

Para actualizar tu información (experiencia, skills, logros, educación, datos de contacto, etc.), edita ese archivo y los cambios se reflejarán en todo el sitio automáticamente.

### Cambiar el CV descargable

Reemplaza el archivo:
```
public/Eduardo_Poveda_CV.pdf
```
con tu versión más reciente (mantén el mismo nombre o actualiza las referencias en `navbar.tsx`, `hero.tsx` y el componente mobile del navbar).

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
