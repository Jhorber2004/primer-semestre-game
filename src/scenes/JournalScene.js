// ============================================================
// JournalScene.js — Diario de Alex
// Muestra conceptos aprendidos y progreso del estudiante
// ============================================================

import GameState from '../utils/GameState.js';

export default class JournalScene extends Phaser.Scene {
  constructor() {
    super({ key: 'JournalScene' });
  }

  create() {
    const { width, height } = this.scale;

    this.add.rectangle(0, 0, width, height, 0x05050f, 0.97).setOrigin(0);

    // Título
    this.add.text(width / 2, 28, '📓  Diario de Alex', {
      fontSize: '26px', color: '#00ff99', fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(width / 2, 60, 'Registro de conocimientos — Primer Semestre UCE', {
      fontSize: '12px', color: '#556655'
    }).setOrigin(0.5);

    // Separador
    this.add.rectangle(0, 80, width, 1, 0x223322).setOrigin(0);

    // Todos los conceptos del juego
    const conceptos = [
      // Pensamiento Computacional
      { nombre: '🧠 Algoritmos',          clave: 'algoritmos',       categoria: 'Pensamiento Computacional' },
      { nombre: '🔀 Descomposición',       clave: 'descomposicion',   categoria: 'Pensamiento Computacional' },
      { nombre: '🔍 Reconocimiento de Patrones', clave: 'patrones',  categoria: 'Pensamiento Computacional' },
      { nombre: '💡 Abstracción',          clave: 'abstraccion',      categoria: 'Pensamiento Computacional' },
      // Programación básica
      { nombre: '📦 Variables',            clave: 'variables',        categoria: 'Programación Básica' },
      { nombre: '🏷️ Tipos de datos',       clave: 'tipos_datos',      categoria: 'Programación Básica' },
      { nombre: '➕ Operadores',           clave: 'operadores',       categoria: 'Programación Básica' },
      { nombre: '🔀 Condicionales',        clave: 'condicionales',    categoria: 'Programación Básica' },
      { nombre: '🔁 Bucles',              clave: 'bucles',            categoria: 'Programación Básica' },
      { nombre: '⚙️ Funciones',           clave: 'funciones',         categoria: 'Programación Básica' },
      { nombre: '📋 Arreglos',            clave: 'arreglos',          categoria: 'Programación Básica' },
      { nombre: '🐛 Depuración',          clave: 'depuracion',        categoria: 'Programación Básica' },
    ];

    // Agrupa por categoría
    const categorias = [...new Set(conceptos.map(c => c.categoria))];

    let yOffset = 100;
    categorias.forEach(cat => {
      this.add.text(40, yOffset, cat.toUpperCase(), {
        fontSize: '11px', color: '#445544', fontStyle: 'bold'
      });
      yOffset += 22;

      const delCat = conceptos.filter(c => c.categoria === cat);
      delCat.forEach((c, i) => {
        const col      = i % 2;
        const row      = Math.floor(i / 2);
        const x        = 60  + col * 420;
        const y        = yOffset + row * 36;
        const aprendido = GameState.unlockedConcepts.includes(c.clave);
        const color    = aprendido ? '#00ff99' : '#334433';
        const lock     = aprendido ? '' : ' 🔒';

        this.add.text(x, y, c.nombre + lock, {
          fontSize: '14px', color
        });
      });

      const rows = Math.ceil(delCat.length / 2);
      yOffset += rows * 36 + 20;
    });

    // Barra de progreso
    const total    = conceptos.length;
    const learned  = conceptos.filter(c => GameState.unlockedConcepts.includes(c.clave)).length;
    const pct      = Math.round((learned / total) * 100);

    this.add.text(40, height - 70, `Progreso: ${learned}/${total} conceptos (${pct}%)`, {
      fontSize: '13px', color: '#aaaaaa'
    });

    this.add.rectangle(40, height - 50, width - 80, 12, 0x223322).setOrigin(0);
    this.add.rectangle(40, height - 50, (width - 80) * (pct / 100), 12, 0x00ff99).setOrigin(0);

    // Botón cerrar
    const btnCerrar = this.add.text(width / 2, height - 20, '✖  Cerrar diario', {
      fontSize: '14px', color: '#ff6644'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    btnCerrar.on('pointerdown', () => {
      this.scene.stop('JournalScene');
      this.scene.resume('GameScene');
    });
  }
}
