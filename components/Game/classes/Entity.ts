import { Vector2 } from '../types/game';

export class Entity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  groundY: number;

  constructor(x: number, y: number, width: number, height: number, groundY: number) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.width = width;
    this.height = height;
    this.groundY = groundY;
  }

  update(deltaTime: number) {
    // Apply gravity
    const gravity = 0.6;
    this.vy += gravity;

    // Update position
    this.x += this.vx;
    this.y += this.vy;

    // Ground collision
    if (this.y + this.height >= this.groundY) {
      this.y = this.groundY - this.height;
      this.vy = 0;
    }
  }

  getCollisionBox() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height,
    };
  }

  isCollidingWith(other: Entity): boolean {
    const a = this.getCollisionBox();
    const b = other.getCollisionBox();

    return !(a.x + a.width < b.x || a.x > b.x + b.width || a.y + a.height < b.y || a.y > b.y + b.height);
  }
}
