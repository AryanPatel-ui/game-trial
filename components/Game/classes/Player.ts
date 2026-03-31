import { Entity } from './Entity';

export class Player extends Entity {
  health: number = 100;
  maxHealth: number = 100;
  facing: 'left' | 'right' = 'right';
  speed: number = 4;
  jumpPower: number = -12;
  isJumping: boolean = false;
  meleeAttackCooldown: number = 0;
  projectileAttackCooldown: number = 0;
  hitFlashTime: number = 0;
  meleeSwingTime: number = 0;

  constructor(x: number, y: number, groundY: number) {
    super(x, y, 24, 32, groundY);
  }

  moveLeft() {
    this.vx = -this.speed;
    this.facing = 'left';
  }

  moveRight() {
    this.vx = this.speed;
    this.facing = 'right';
  }

  moveStop() {
    this.vx = 0;
  }

  jump() {
    if (this.y >= this.groundY - this.height - 2) {
      this.vy = this.jumpPower;
      this.isJumping = true;
    }
  }

  meleeAttack(): boolean {
    if (this.meleeAttackCooldown <= 0) {
      this.meleeAttackCooldown = 30; // ~0.5s at 60fps
      this.meleeSwingTime = 10; // Show sword swing for a short burst
      return true;
    }
    return false;
  }

  projectileAttack(): boolean {
    if (this.projectileAttackCooldown <= 0) {
      this.projectileAttackCooldown = 40; // ~0.67s at 60fps
      return true;
    }
    return false;
  }

  takeDamage(damage: number) {
    this.health = Math.max(0, this.health - damage);
    this.hitFlashTime = 10; // Flash for 10 frames
  }

  update(deltaTime: number) {
    super.update(deltaTime);
    this.meleeAttackCooldown = Math.max(0, this.meleeAttackCooldown - 1);
    this.projectileAttackCooldown = Math.max(0, this.projectileAttackCooldown - 1);
    this.hitFlashTime = Math.max(0, this.hitFlashTime - 1);
    this.meleeSwingTime = Math.max(0, this.meleeSwingTime - 1);

    // Apply friction
    this.vx *= 0.95;

    // Constrain to screen
    this.x = Math.max(0, Math.min(this.x, 800 - this.width));

    this.isJumping = this.y < this.groundY - this.height - 2;
  }

  isAlive(): boolean {
    return this.health > 0;
  }
}
