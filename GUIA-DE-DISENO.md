# Komón · Guía de diseño

Lo que se agregue a la app debe usar estos valores. Si algo no calza, se conversa antes de inventar uno nuevo.

## Letra
Fuente del sistema (SF Pro en iPhone, Roboto en Android). Los tamaños crecen con el ajuste «Tamaño de texto».

| Tamaño | Dónde se usa |
| --- | --- |
| 36 px (2.25rem) | Cifras protagonistas |
| 28 px (1.75rem) | Título de pantalla |
| 22 px (1.375rem) | Título de confirmación |
| 18 px (1.125rem) | Subtítulo destacado |
| 16 px (1rem) | Texto principal y botones |
| 14 px (0.875rem) | Texto secundario y chips |
| 12 px (0.75rem) | Apoyo y notas |

Excepciones fijas (no crecen): contadores diminutos y la barra de estado simulada.

Grosores: 400 (normal), 510 (destacado), 590 (fuerte).

## Esquinas redondeadas

| Nombre | Valor | Dónde |
| --- | --- | --- |
| `--r-sm` | 8 px | Detalles pequeños |
| `--r-md` | 12 px | Zonas punteadas y piezas medianas |
| `--r-2xl` | 16 px | Tarjetas y avisos |
| `--r-3xl` | 24 px | Bloques grandes |
| `--r-sheet` | 28 px | Ventanas que suben desde abajo |
| `--r-full` | píldora | Botones, chips y etiquetas |

Los círculos (avatares, puntos, interruptores) usan la mitad de su alto.

## Color
| Nombre | Uso |
| --- | --- |
| `--primary` #cc4a25 | Acción principal |
| `--surface` / `--muted` / `--elevated` | Fondo, tarjeta, capa superior |
| `--content` / `--content-muted` / `--content-subtle` | Texto principal, secundario, tenue |
| `--success` / `--warning` / `--danger` | Estados |

Los valores de fondo y texto cambian solos entre modo claro y oscuro.

## Movimiento
| Qué | Duración |
| --- | --- |
| Presionar un botón | 0,15 s |
| Cambiar de pantalla | 0,25 a 0,28 s |
| Aparición del contenido | 0,38 s, escalonada |
| Ventana inferior | entra 0,42 s, sale 0,22 s |

Salir siempre es más rápido que entrar. Con «Reducir movimiento» todo queda casi instantáneo.

## Vibración
Dos pulsos cortos al confirmar, uno largo si algo falla. Se apaga en Apariencia. El iPhone no la permite en la web.

## Nombres
«Paquetes» es la sección. «Locker» es solo la caja física del lobby.
