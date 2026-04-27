# El Primer Semestre 🎮
### Software Educativo — Pensamiento Computacional
**Universidad Central del Ecuador — Pedagogía en Informática**

---

## ¿Qué es este juego?
Un videojuego RPG 2D top-down ambientado en la Facultad de Filosofía de la UCE.
El jugador controla a Alex, un estudiante nuevo que debe sobrevivir el primer semestre
aprendiendo Pensamiento Computacional y conceptos básicos de programación.

## Cómo correrlo localmente

### Opción 1 — VS Code con Live Server (recomendado)
1. Instala la extensión **Live Server** en VS Code
2. Click derecho en `index.html` → **Open with Live Server**
3. El juego abre en `http://localhost:5500`

### Opción 2 — Node.js
```bash
npx serve .
```
Abre `http://localhost:3000`

> ⚠️ No abras index.html directo en el navegador.
> Phaser necesita un servidor local por los módulos ES6.

---

## Estructura del proyecto

```
primer-semestre/
├── index.html              # Punto de entrada HTML
├── src/
│   ├── main.js             # Configuración de Phaser + registro de escenas
│   ├── scenes/
│   │   ├── BootScene.js    # Carga mínima inicial
│   │   ├── PreloadScene.js # Carga todos los assets
│   │   ├── MenuScene.js    # Pantalla de inicio
│   │   ├── GameScene.js    # Mapa + jugador + NPCs
│   │   ├── DialogScene.js  # Sistema de diálogos
│   │   ├── UIScene.js      # HUD (capítulo, PK, diario)
│   │   └── JournalScene.js # Diario de Alex
│   ├── entities/
│   │   ├── Player.js       # Movimiento y control de Alex
│   │   └── NPC.js          # Lógica de NPCs e interacción
│   ├── data/
│   │   └── dialogs.js      # Todos los diálogos del juego
│   └── utils/
│       └── GameState.js    # Estado global (progreso, PK, conceptos)
├── assets/
│   ├── images/
│   │   ├── characters/     # Sprites y retratos de personajes
│   │   ├── maps/           # Tilesets del mapa
│   │   ├── ui/             # Elementos de interfaz
│   │   └── backgrounds/    # Fondos para diálogos
│   └── audio/
│       ├── music/          # Música de fondo
│       └── sfx/            # Efectos de sonido
├── maps/                   # Archivos .json exportados de Tiled
└── docs/                   # Documentación del proyecto (GDD)
```

---

## Controles
| Tecla | Acción |
|-------|--------|
| WASD / Flechas | Mover a Alex |
| E / Espacio | Interactuar con NPCs |
| Click | Avanzar diálogo |

---

## Personajes escondidos
Explora la facultad para encontrar a los 8 personajes ocultos:
- Don Fausto → Variables
- Mishel → Tipos de datos
- Profe Ramírez → Operadores
- Carmen → Condicionales
- Tito → Bucles
- Daniela → Funciones
- Patricio → Arreglos
- Sofía → Depuración

---

## Tecnologías
- **Phaser.js 3.60** — Motor de juego 2D
- **JavaScript ES6** — Lenguaje principal
- **Tiled Map Editor** — Diseño de mapas
- **GitHub Pages** — Deployment
