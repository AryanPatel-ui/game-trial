import { Player } from './Player';

export class Enemy extends Player {
  aiDecisionCooldown: number = 0;

  constructor(x: number, y: number, groundY: number) {
    super(x, y, groundY);
    this.facing = 'left';
  }

  updateAI(player: Player) {
    if (this.aiDecisionCooldown > 0) {
      this.aiDecisionCooldown--;
      return;
    }

    const distanceToPlayer = Math.abs(player.x - this.x);
    const closeRange = 80;
    const farRange = 400;

    // Decide action every 30 frames
    if (this.aiDecisionCooldown === 0) {
      this.aiDecisionCooldown = 30;

      if (distanceToPlayer > farRange) {
        // Move towards player
        if (player.x > this.x) {
          this.moveRight();
        } else {
          this.moveLeft();
        }
      } else if (distanceToPlayer > closeRange) {
        // Medium distance - move closer or attack at range
        if (player.x > this.x) {
          this.moveRight();
        } else {
          this.moveLeft();
        }

        // Random chance to use projectile
        if (Math.random() > 0.6) {
          this.projectileAttack();
        }
      } else {
        // Close range - attack with melee or jump
        this.moveStop();

        if (Math.random() > 0.4) {
          this.meleeAttack();
        } else {
          this.projectileAttack();
        }

        // Random jump to add variety
        if (Math.random() > 0.8) {
          this.jump();
        }
      }

      // Face the player
      if (player.x > this.x) {
        this.facing = 'right';
      } else {
        this.facing = 'left';
      }
    }
  }
}
