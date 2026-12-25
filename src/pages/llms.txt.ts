import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const content = `# Tenyo (天与) — Rutinas de Gym y Calistenia Offline para Android
> Aplicación nativa de entrenamiento físico y biomecánica con más de 1,300 ejercicios explicados paso a paso, selector muscular interactivo en Rive 2D (360° Frente/Espalda) y arquitectura 100% offline-first sin publicidad ni telemetría.

- Sitio Oficial: https://tenyo.aescalante.dev
- Autor: Antoni Escalante (https://aescalante.dev)
- Google Play Store: https://play.google.com/store/apps/details?id=com.aescalante.dev.tenyo
- Repositorio Open Source: https://github.com/aescalantedev/tenyo-gym-app
- Política de Privacidad: https://tenyo.aescalante.dev/privacy

## Características Principales
- Mapa Corporal Interactivo en Rive 2D: Selección táctil de zonas musculares con rotación Frente y Espalda.
- +1,300 Ejercicios con Biomecánica: Máquinas de gimnasio, barras olímpicas, mancuernas, poleas y calistenia en casa con músculos agonistas y sinergistas.
- 100% Offline y Privacidad Absoluta: Base de datos local Room SQLite en Android, sin cuentas obligatorias ni anuncios.
- Stack Técnico: Kotlin 2.0+, Jetpack Compose, Room SQLite, Koin, Navigation 3, Rive 2D.
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
