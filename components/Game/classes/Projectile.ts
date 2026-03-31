export class Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number = 8;
  height: number = 8;
  damage: number = 15;
  owner: 'player' | 'enemy';
  lifetime: number = 300; // 5 seconds at 60fps

  constructor(x: number, y: number, vx: number, vy: number, owner: 'player' | 'enemy') {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.owner = owner;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.lifetime--;
  }

  isAlive(): boolean {
    return this.lifetime > 0 && this.x > -50 && this.x < 850;
  }

  getCollisionBox() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height,
    };
  }

  isCollidingWith(x: number, y: number, width: number, height: number): boolean {
    const box = this.getCollisionBox();
    return !(box.x + box.width < x || box.x > x + width || box.y + box.height < y || box.y > y + height);
  }
}
