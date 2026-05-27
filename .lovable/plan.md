# CERES Arts Company — App Mobile

Experiencia mobile premium para academia artística/danza, inspirada en el logo (diosa con corona de laurel, paleta oliva/dorado/ivory).

## Alcance (Core primero)

5 pantallas navegables + bottom nav + design system reutilizable:

1. **Splash** — logo CERES centrado, fondo ivory, animación sutil de entrada
2. **Login** — inputs elegantes, CTA premium, acento artístico
3. **Home Dashboard** — saludo, próxima clase, progreso, asistencia %, evento destacado, quote, accesos rápidos
4. **Clases** — lista premium con cards (nombre, profe, horario, nivel) + detalle de clase básico al tap
5. **Perfil** — avatar, nivel artístico, disciplina, stats simples, achievements, settings básicos

Pantallas diferidas para iteración 2: Progreso completo, Eventos feed, Notificaciones, Detalle de clase extendido.

## Flujo de diseño

1. Generar **3 direcciones renderizadas** con `design--create_directions`, todas ancladas al logo (oliva/dorado/ivory, sensación editorial luxury). Variarán en composición, densidad y registro emocional:
   - **Editorial Sereno** — mucho whitespace, tipografía serif display, ritmo de revista de moda minimalista
   - **Botánico Cálido** — texturas suaves, gradientes oliva→crema, acentos dorados, sensación orgánica
   - **Galería Moderna** — grid asimétrico, contrastes oliva oscuro/ivory, tipografía contemporánea
2. Presentar las 3 con `ask_questions` tipo `prototype` para que elijas una
3. Construir la app respetando composición, tokens y tipografía de la elegida

## Stack técnico

- TanStack Start (ya configurado), file-based routing en `src/routes/`
- Rutas: `/` (splash→redirect), `/login`, `/home`, `/clases`, `/clases/$id`, `/perfil`
- Bottom navigation persistente vía layout `_app.tsx` (oculto en splash/login)
- **Mock data** en `src/lib/mock/` (usuario, clases, asistencia, evento destacado, achievements)
- Sin backend, sin auth real — login es UI demo que navega a `/home`
- Placeholders visuales: bloques de color, gradientes oliva→crema, siluetas SVG simples (sin generación de imágenes IA)

## Design System

En `src/styles.css`:
- Tokens oklch: `--olive`, `--olive-deep`, `--gold-soft`, `--ivory`, `--cream`, `--charcoal`
- Gradientes: `--gradient-olive`, `--gradient-cream`
- Sombras suaves premium: `--shadow-soft`, `--shadow-elevated`
- Radius generoso (16-24px)
- Tipografía: pareja serif display (headings) + sans elegante (body) — definida tras elegir dirección

Componentes reutilizables en `src/components/ceres/`:
- `PremiumButton`, `PremiumCard`, `ProgressRing`, `AvatarBadge`, `LevelChip`, `ScheduleCard`, `QuoteBlock`, `BottomNav`, `SectionHeader`, `EmptyState`

Componentes shadcn existentes se re-stylan vía tokens, no se reescriben.

## Mobile-first

Diseño optimizado para viewport mobile (375-414px). Setearé el preview a mobile antes de construir.

## Entregable final

- Design system aplicado y documentado en tokens
- 5 pantallas pulidas, navegables con bottom nav
- Mock data realista (clases de ballet, contemporáneo, etc., con profes y horarios)
- Microinteracciones sutiles (fade-in, hover-scale en cards)
- Identidad visual coherente con el logo en cada pantalla

## Notas

- No usaré stock photos. Lifestyle/danza se sugiere con composición, color y siluetas hasta que decidas generar imágenes IA.
- Logo se copiará a `src/assets/ceres-logo.jpeg` para uso en splash y header de perfil.
