export interface Vector2 {
  x: number;
  y: number;
}

export interface GameState {
  isPlaying: boolean;
  gameOver: boolean;
  winner: 'player' | 'enemy' | null;
}

export interface AnimationFrame {
  frameIndex: number;
  animationType: 'idle' | 'walk' | 'jump' | 'attack' | 'hit';
}

export interface ProjectileData {
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  owner: 'player' | 'enemy';
}
