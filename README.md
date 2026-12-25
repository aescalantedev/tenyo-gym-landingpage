# Tenyo Landing Page

Landing page oficial y portal de privacidad de **Tenyo**, aplicación Android de entrenamiento con guía visual de ejercicios y mapa muscular interactivo.

- **URL de producción:** https://tenyo.aescalante.dev
- **Stack:** [Astro](https://astro.build), [Tailwind CSS v4](https://tailwindcss.com) y [@lucide/astro](https://lucide.dev)
- **Estado del producto:** Prueba cerrada en Google Play

## Rutas principales

- `/`: Landing page enfocada en la conversión a la prueba cerrada en Google Play (Hero, Problema/Solución, Beneficios, Mapa muscular, Capturas, Descarga en 2 pasos, FAQ y Footer).
- `/privacy`: Política de privacidad oficial para Google Play Console.
- `/llms.txt`: Resumen de contexto para agentes y buscadores.

## Comandos disponibles

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Compilar para producción (SSG estático en /dist)
pnpm build

# Vista previa de la compilación
pnpm preview
```

## Despliegue (`tenyo.aescalante.dev`)

En Vercel o Cloudflare Pages:
1. Conecta este repositorio.
2. **Build command:** `pnpm build`
3. **Output directory:** `dist`
4. Añade el dominio personalizado `tenyo.aescalante.dev` y configura el registro CNAME en tu DNS.
