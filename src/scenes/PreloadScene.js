// ============================================================
// PreloadScene.js — Carga todos los assets del juego
// Descomenta cada línea cuando tengas los archivos reales
// ============================================================

export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    
     this.load.tilemapTiledJSON('facultad', 'maps/facultad.json');
     this.load.image('tiles', 'assets/images/maps/tilemap_packed.png');

    // --- PERSONAJE PRINCIPAL ---
    // this.load.spritesheet('alex', 'assets/images/characters/alex.png', {
    //   frameWidth: 32, frameHeight: 48
    // });

    // --- RETRATOS para diálogos (pantalla completa) ---
    // this.load.image('portrait_alex',    'assets/images/characters/portraits/alex.png');
    // this.load.image('portrait_fausto',  'assets/images/characters/portraits/fausto.png');
    // this.load.image('portrait_mishel',  'assets/images/characters/portraits/mishel.png');
    // this.load.image('portrait_tito',    'assets/images/characters/portraits/tito.png');
    // this.load.image('portrait_carmen',  'assets/images/characters/portraits/carmen.png');
    // this.load.image('portrait_daniela', 'assets/images/characters/portraits/daniela.png');
    // this.load.image('portrait_patricio','assets/images/characters/portraits/patricio.png');
    // this.load.image('portrait_sofia',   'assets/images/characters/portraits/sofia.png');
    // this.load.image('portrait_ramirez', 'assets/images/characters/portraits/ramirez.png');

    // --- FONDOS para escenas de diálogo ---
    // this.load.image('bg_aula',       'assets/images/backgrounds/aula.png');
    // this.load.image('bg_biblioteca', 'assets/images/backgrounds/biblioteca.png');
    // this.load.image('bg_bar',        'assets/images/backgrounds/bar.png');

    // --- UI ---
    // this.load.image('dialog_box', 'assets/images/ui/dialog_box.png');
    // this.load.image('journal_bg', 'assets/images/ui/journal_bg.png');
    // this.load.image('btn_e',      'assets/images/ui/btn_e.png');

    // --- AUDIO ---
    // this.load.audio('bgm_menu',     'assets/audio/music/menu.mp3');
    // this.load.audio('bgm_facultad', 'assets/audio/music/facultad.mp3');
    // this.load.audio('sfx_dialog',   'assets/audio/sfx/dialog_blip.mp3');
    // this.load.audio('sfx_pk',       'assets/audio/sfx/pk_gain.mp3');
  }

  create() {
    this.scene.start('MenuScene');
  }
}
