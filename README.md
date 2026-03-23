# Asesorias Landing Page

Landing page para servicios de tutoría y asesoría en programación.

## Requisitos

- Node.js 18+
- npm o yarn

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Personalización

1. Cambia el número de WhatsApp en cada archivo de componente (busca `WHATSAPP_LINK`)
2. Actualiza tu nombre y descripción en `AboutSection.tsx`
3. Modifica los lenguajes y frameworks según tu oferta

## Estructura

```
src/
├── app/
│   ├── globals.css    # Estilos globales y variables
│   ├── layout.tsx     # Layout principal
│   └── page.tsx       # Página principal
└── components/
    ├── Hero.tsx           # Sección hero
    ├── LanguagesSection.tsx   # Lenguajes principales
    ├── FrameworksSection.tsx  # Frameworks (discreto)
    ├── AboutSection.tsx       # Sobre mí
    └── FinalCTA.tsx           # CTA final
```
