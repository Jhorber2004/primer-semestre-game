// ============================================================
// GameState.js — Estado global del juego
// Guarda progreso: capítulo, PK, mini historias, conceptos
// ============================================================

const GameState = {
  chapter:              1,
  pk:                   0,
  completedMiniStories: [],
  unlockedConcepts:     [],

  addPK(amount) {
    this.pk += amount;
  },

  completeMiniStory(npcKey) {
    if (!this.completedMiniStories.includes(npcKey)) {
      this.completedMiniStories.push(npcKey);
    }
  },

  unlockConcept(concept) {
    if (!this.unlockedConcepts.includes(concept)) {
      this.unlockedConcepts.push(concept);
    }
  },

  nextChapter() {
    if (this.chapter < 5) this.chapter++;
  },

  isCompleted(npcKey) {
    return this.completedMiniStories.includes(npcKey);
  }
};

export default GameState;
