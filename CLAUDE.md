# Komón APP · contexto para Claude

Prototipo funcional web móvil de **Komón APP**, la app del **Residente** de un edificio (Proyecto de Título INACAP, Diseño de Interacción Digital). Se usa para **testeo de usabilidad** con residentes; todos los datos son de ejemplo (no hay backend).

Publicado en https://komon-app.vercel.app/ — Vercel despliega solo cada push a `main`.

## Cómo trabajar con el usuario
- Habla en **español de Chile**, sin jerga técnica: el usuario es diseñador, no programador.
- Después de cada cambio: compilar (`npm run build`), hacer commit con un mensaje en español que describa el cambio de diseño (ver `git log` para el estilo: "Pantalla: qué cambió") y hacer push a `main` para que se vea en Vercel, salvo que el usuario pida lo contrario.
- Cambios pequeños y fáciles de revertir; si el usuario dice "vuelve atrás", revertir el commit correspondiente.

## Stack y archivos
- React 18 + Vite 5, sin router ni librería de estado. Íconos: `lucide-react`. Fuente: Inter (fontsource) con fallback SF Pro.
- `src/App.jsx` — toda la app: estado global, navegación y todas las pantallas (una función por pantalla: `Onb`, `Home`, `Accesos`, `NuevoPase`, `Encomiendas` (lockers), `Finanzas`, `Pagar`, `Reservar`, `SolForm`, `Avisos`, `Perfil`, `Accesib`, etc.).
- `src/ui.jsx` — componentes compartidos (`Header`, `TabHeader`, `Btn`, `Sheet`, `Switch`, `Tabs`, `Tile`, `Qr`, `Calendar`…) y utilidades de fecha/dinero. `TODAY` está fijo en 21-11-2026 para que la demo sea estable.
- `src/data.js` — datos iniciales de la demo (`initial()`), bloques de reserva, estados de solicitudes.
- `src/styles.css` — tokens del design system en `:root` (tema oscuro por defecto) y `html[data-theme=claro]`; tamaños de texto con `html[data-size=s|l|xl]`. Usar siempre las variables (`--primary`, `--surface`, `--content-muted`, `--r-2xl`…) en vez de colores sueltos.
- `public/` — íconos de la PWA, `manifest.webmanifest`, `sw.js` (service worker mínimo, no cachea).
- `brand/` — logos e ícono de Komón.
- `public/v1/` — copia ya armada de la primera versión (21-11-2026, commit `e8e8ff3`) para comparar. Se abre desde los botones ocultos de Perfil. No editar a mano.

## Conceptos clave
- **Estado**: un solo objeto `st` que se guarda en localStorage (`LS = 'komon-demo-v6'`). Si cambias la forma de los datos iniciales, sube la versión de la clave para que los teléfonos de prueba no queden con datos viejos.
- **Navegación**: 4 pestañas — Inicio, Servicios (accesos, lockers, reservas), Avisos y Gestión (finanzas y solicitudes).
- **Modo moderador** (en Perfil): interruptores para el testeo — el próximo pago falla, el locker no abre, gasto común vencido, selector de diseño del Inicio (Naranja / Grises / Original), y vistas de administración (avisos leídos, evaluación del conserje). "Cerrar sesión" / "Restablecer demo" reinicia todo para el siguiente participante.
- **Marco de escritorio**: en pantallas ≥ 520 px la app se muestra dentro de un teléfono de 390×844. En celular ocupa toda la pantalla. Probar anchos de 320 a 480 px y los tamaños de texto Pequeño a Muy grande.

## Estado al 30-11-2026
- Último trabajo: navegación en 4 pestañas, control segmentado "Requiere atención / Avisos" en el Inicio, ajustes por feedback de diseño.
- Se probó una **identidad gráfica (casa del logo en estados vacíos y "rayita" de marca en títulos)** y se **deshizo**: se definirá más adelante. No reintroducirla sin que el usuario lo pida.

## Documentos relacionados (artefactos de Claude)
- Ficha del proyecto: https://claude.ai/artifact/V4tcyr8jnrKfE8EQVLn9js
- Propuesta de valor: https://claude.ai/artifact/3nRgchSoqcWmBwoKrKrxwP
- Funciones del Residente y compatibilidad: https://claude.ai/artifact/LyQmMsXvquFua6dKoDRNXU
- Mejoras para la versión 1.1: https://claude.ai/artifact/RwZ3xrpCoUMtvx8wE9qCj3
- Mapa de flujo y de usuario: https://claude.ai/artifact/JkLcLw2A5iTKgYaMK1U7VA
- Testeo Komón APP: https://claude.ai/artifact/7B8mscbrXagUwE5Ua8y6L9
