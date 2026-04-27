// ============================================================
// DialogScene.js — Sistema de diálogos
// Pantalla completa: fondo oscuro + retrato + texto typewriter
// Avanzar con E, Espacio o click
// ============================================================

export default class DialogScene extends Phaser.Scene {
  constructor() {
    super({ key: 'DialogScene' });
    this.currentLine   = 0;
    this.isTyping      = false;
    this.fullText      = '';
    this.typeTimer     = null;
  }

  init(data) {
    this.npcName     = data.npcName     || 'Desconocido';
    this.portraitKey = data.portraitKey || null;
    this.dialog      = data.dialog      || [
      { speaker: 'Sistema', text: 'Este personaje no tiene diálogo aún.' }
    ];
    this.currentLine = 0;
  }

  create() {
    const { width, height } = this.scale;

    // Fondo completamente oscuro (el mapa desaparece)
    this.bg = this.add.rectangle(0, 0, width, height, 0x000000, 0.92).setOrigin(0);

    // Zona del retrato (izquierda, centro vertical)
    this.portraitZone = this.add.rectangle(150, height / 2 - 20, 200, 260, 0x1a2a3a)
      .setOrigin(0.5);

    // Emoji placeholder — reemplazar con imagen real del personaje
    this.portraitEmoji = this.add.text(150, height / 2 - 20, '🧑', {
      fontSize: '80px'
    }).setOrigin(0.5);

    // Animación de boca (alterna entre 2 emojis mientras escribe)
    this.mouthOpen  = false;
    this.mouthTimer = this.time.addEvent({
      delay: 120,
      loop:  true,
      callback: () => {
        if (this.isTyping) {
          this.mouthOpen = !this.mouthOpen;
          // Cuando tengas sprites reales, aquí cambias el frame:
          // this.portrait.setFrame(this.mouthOpen ? 1 : 0);
        }
      }
    });

    // Panel inferior de diálogo
    this.add.rectangle(0, height - 200, width, 200, 0x0d1b2a, 0.97).setOrigin(0);
    this.add.rectangle(0, height - 204, width, 4, 0x00ff99, 1).setOrigin(0);

    // Nombre del hablante
    this.nameBox = this.add.rectangle(290, height - 210, 180, 30, 0x00ff99).setOrigin(0, 0.5);
    this.nameText = this.add.text(300, height - 210, this.npcName, {
      fontSize: '14px',
      color:    '#000000',
      fontStyle: 'bold'
    }).setOrigin(0, 0.5);

    // Texto del diálogo
    this.dialogText = this.add.text(290, height - 180, '', {
      fontSize:   '16px',
      color:      '#e8e8e8',
      wordWrap:   { width: width - 330 },
      lineSpacing: 8
    });

    // Indicador de continuar
    this.continueHint = this.add.text(width - 20, height - 20, '[ E ] Continuar', {
      fontSize: '12px',
      color:    '#666666'
    }).setOrigin(1).setVisible(false);

    // Animación parpadeo del indicador
    this.tweens.add({
      targets:  this.continueHint,
      alpha:    0.2,
      duration: 500,
      yoyo:     true,
      repeat:   -1
    });

    // Controles
    this.input.keyboard.on('keydown-E',     () => this.advance());
    this.input.keyboard.on('keydown-SPACE', () => this.advance());
    this.input.on('pointerdown',            () => this.advance());

    this.showLine(0);
  }

  showLine(index) {
    if (index >= this.dialog.length) {
      this.endDialog();
      return;
    }

    this.currentLine = index;
    this.fullText    = this.dialog[index].text;
    this.isTyping    = true;
    this.continueHint.setVisible(false);
    this.dialogText.setText('');

    // Actualiza nombre si cambia el hablante
    if (this.dialog[index].speaker) {
      this.nameText.setText(this.dialog[index].speaker);
    }

    // Efecto typewriter
    let i = 0;
    this.typeTimer = this.time.addEvent({
      delay:  28,
      repeat: this.fullText.length - 1,
      callback: () => {
        this.dialogText.setText(this.dialogText.text + this.fullText[i]);
        i++;
        if (i >= this.fullText.length) {
          this.isTyping = false;
          this.continueHint.setVisible(true);
        }
      }
    });
  }

  advance() {
    if (this.isTyping) {
      // Muestra todo el texto inmediatamente
      if (this.typeTimer) this.typeTimer.remove();
      this.dialogText.setText(this.fullText);
      this.isTyping = false;
      this.continueHint.setVisible(true);
    } else {
      this.showLine(this.currentLine + 1);
    }
  }

  endDialog() {
    if (this.mouthTimer) this.mouthTimer.remove();
    this.scene.stop('DialogScene');
    this.scene.resume('GameScene');
  }
}
