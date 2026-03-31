import { Player } from '../classes/Player';
import { Projectile } from '../classes/Projectile';
import type { MapTheme } from '../types/map';

export class PixelArtRenderer {
  ctx: CanvasRenderingContext2D;
  private frame = 0;
  private readonly worldWidth = 800;
  private readonly worldHeight = 500;
  private readonly groundY = 450;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }

  drawBackground(mapTheme: MapTheme = 'retro') {
    this.frame += 1;

    const themeSky: Record<MapTheme, [string, string, string]> = {
      city: ['#0b1321', '#1d3557', '#3b4561'],
      future: ['#06081c', '#1a1f47', '#4c1d95'],
      jungle: ['#0b1f14', '#1f4d2a', '#3d6d38'],
      snow: ['#a5b4d3', '#b9d8f5', '#dbeafe'],
      retro: ['#22162e', '#3b2f55', '#6a4b54'],
    };
    const [skyTop, skyMid, skyBottom] = themeSky[mapTheme];

    // Sky gradient
    const sky = this.ctx.createLinearGradient(0, 0, 0, this.groundY);
    sky.addColorStop(0, skyTop);
    sky.addColorStop(0.55, skyMid);
    sky.addColorStop(1, skyBottom);
    this.ctx.fillStyle = sky;
    this.ctx.fillRect(0, 0, this.worldWidth, this.worldHeight);

    if (mapTheme === 'snow') {
      this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      for (let i = 0; i < 80; i++) {
        const x = (i * 83 + this.frame * 0.7) % this.worldWidth;
        const y = (i * 41 + this.frame * 1.1) % this.groundY;
        this.ctx.fillRect(x, y, 2, 2);
      }
    } else {
      const moonX = mapTheme === 'future' ? 140 : 665;
      const moonY = 90;
      this.ctx.fillStyle =
        mapTheme === 'future' ? 'rgba(45, 212, 191, 0.2)' : mapTheme === 'retro' ? 'rgba(255, 191, 128, 0.2)' : 'rgba(196, 217, 255, 0.18)';
      this.ctx.beginPath();
      this.ctx.arc(moonX, moonY, 58, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.fillStyle = mapTheme === 'future' ? '#67e8f9' : mapTheme === 'retro' ? '#ffd29b' : '#d7e7ff';
      this.ctx.beginPath();
      this.ctx.arc(moonX, moonY, 22, 0, Math.PI * 2);
      this.ctx.fill();

      for (let i = 0; i < 35; i++) {
        const x = (i * 97) % this.worldWidth;
        const y = 30 + ((i * 57) % 180);
        const twinkle = (Math.sin((this.frame + i * 17) * 0.08) + 1) * 0.35 + 0.2;
        const starColor = mapTheme === 'future' ? '45, 212, 191' : mapTheme === 'retro' ? '255, 210, 156' : '255, 255, 255';
        this.ctx.fillStyle = `rgba(${starColor}, ${twinkle.toFixed(3)})`;
        this.ctx.fillRect(x, y, 2, 2);
      }
    }

    if (mapTheme === 'jungle') {
      this.ctx.fillStyle = '#1f5133';
      for (let i = 0; i < 16; i++) {
        const x = i * 52;
        const h = 60 + ((i * 23) % 90);
        this.ctx.fillRect(x, this.groundY - h, 28, h);
        this.ctx.beginPath();
        this.ctx.arc(x + 14, this.groundY - h, 30, 0, Math.PI * 2);
        this.ctx.fill();
      }
    } else {
      // Mountains (back layer)
      this.ctx.fillStyle = mapTheme === 'snow' ? '#7a8ba7' : mapTheme === 'retro' ? '#4f3f5e' : '#24224f';
      for (let i = -1; i < 8; i++) {
        const baseX = i * 130;
        this.ctx.beginPath();
        this.ctx.moveTo(baseX, this.groundY);
        this.ctx.lineTo(baseX + 55, 275);
        this.ctx.lineTo(baseX + 130, this.groundY);
        this.ctx.closePath();
        this.ctx.fill();
      }

      // Skyline / city blocks
      this.ctx.fillStyle = mapTheme === 'future' ? '#101c4a' : mapTheme === 'retro' ? '#2f233f' : '#191938';
      for (let i = 0; i < 13; i++) {
        const x = i * 64;
        const h = 60 + ((i * 29) % 85);
        this.ctx.fillRect(x, this.groundY - h, 48, h);
        this.ctx.fillStyle = mapTheme === 'future' ? '#2dd4bf' : mapTheme === 'retro' ? '#8f7b70' : '#252555';
        for (let wy = this.groundY - h + 8; wy < this.groundY - 6; wy += 10) {
          for (let wx = x + 6; wx < x + 42; wx += 10) {
            if ((wx + wy + i) % 3 === 0) {
              this.ctx.fillRect(wx, wy, 4, 5);
            }
          }
        }
        this.ctx.fillStyle = mapTheme === 'future' ? '#101c4a' : mapTheme === 'retro' ? '#2f233f' : '#191938';
      }
    }

    // Arena floor
    const floorTheme: Record<MapTheme, [string, string]> = {
      city: ['#5b6470', '#2f3640'],
      future: ['#0e7490', '#1e3a8a'],
      jungle: ['#249a43', '#14612a'],
      snow: ['#e5f2ff', '#bfd5f2'],
      retro: ['#8a6a3f', '#4f3924'],
    };
    const [floorTop, floorBottom] = floorTheme[mapTheme];
    const floor = this.ctx.createLinearGradient(0, this.groundY, 0, this.worldHeight);
    floor.addColorStop(0, floorTop);
    floor.addColorStop(1, floorBottom);
    this.ctx.fillStyle = floor;
    this.ctx.fillRect(0, this.groundY, this.worldWidth, this.worldHeight - this.groundY);

    // Floor texture per map
    if (mapTheme === 'snow') {
      this.ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      for (let i = 0; i < this.worldWidth; i += 24) {
        this.ctx.fillRect(i, this.groundY + ((i / 24) % 2 === 0 ? 8 : 16), 10, 4);
      }
    } else {
      this.ctx.strokeStyle =
        mapTheme === 'future' ? 'rgba(45, 212, 191, 0.3)' : mapTheme === 'retro' ? 'rgba(255, 203, 132, 0.2)' : 'rgba(50, 240, 150, 0.22)';
      this.ctx.lineWidth = 2;
      for (let y = this.groundY + 8; y < this.worldHeight; y += 10) {
        this.ctx.beginPath();
        this.ctx.moveTo(0, y);
        this.ctx.lineTo(this.worldWidth, y);
        this.ctx.stroke();
      }
    }

    // Center line + arena lights
    this.ctx.fillStyle = mapTheme === 'snow' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.25)';
    this.ctx.fillRect(398, this.groundY, 4, this.worldHeight - this.groundY);
    this.ctx.fillStyle =
      mapTheme === 'future' ? 'rgba(45, 212, 191, 0.2)' : mapTheme === 'retro' ? 'rgba(255, 170, 94, 0.16)' : 'rgba(68, 255, 186, 0.14)';
    this.ctx.fillRect(0, this.groundY - 6, this.worldWidth, 6);

    // Subtle scanline/vignette for CRT feel
    this.ctx.fillStyle = mapTheme === 'retro' ? 'rgba(0, 0, 0, 0.2)' : 'rgba(0, 0, 0, 0.1)';
    const scanStep = mapTheme === 'retro' ? 3 : 4;
    for (let y = 0; y < this.worldHeight; y += scanStep) {
      this.ctx.fillRect(0, y, this.worldWidth, 1.2);
    }

    // Dust/noise for older retro look
    if (mapTheme === 'retro') {
      this.ctx.fillStyle = 'rgba(250, 225, 185, 0.12)';
      for (let i = 0; i < 120; i++) {
        const x = (i * 71 + this.frame * 0.2) % this.worldWidth;
        const y = (i * 53 + this.frame * 0.15) % this.worldHeight;
        this.ctx.fillRect(x, y, 1, 1);
      }

      // Warm CRT tint
      this.ctx.fillStyle = 'rgba(255, 190, 120, 0.08)';
      this.ctx.fillRect(0, 0, this.worldWidth, this.worldHeight);
    }
    const vignette = this.ctx.createRadialGradient(400, 250, 150, 400, 250, 420);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.28)');
    this.ctx.fillStyle = vignette;
    this.ctx.fillRect(0, 0, this.worldWidth, this.worldHeight);
  }

  drawCharacter(
    character: Player,
    isHit: boolean = false,
    variant: 'player' | 'enemy' = 'player',
    mapTheme: MapTheme = 'retro',
  ) {
    const { x, y, width, height, facing } = character;
    const enemyThemeColors: Record<MapTheme, { primary: string; secondary: string; belt: string }> = {
      city: { primary: '#64748b', secondary: '#334155', belt: '#facc15' },
      future: { primary: '#22d3ee', secondary: '#0f766e', belt: '#a78bfa' },
      jungle: { primary: '#4d7c0f', secondary: '#365314', belt: '#f59e0b' },
      snow: { primary: '#e2e8f0', secondary: '#94a3b8', belt: '#60a5fa' },
      retro: { primary: '#ef4444', secondary: '#7f1f1f', belt: '#facc15' },
    };
    const enemyPalette = enemyThemeColors[mapTheme];
    const teamPrimary = variant === 'player' ? '#2f86ff' : enemyPalette.primary;
    const teamSecondary = variant === 'player' ? '#1f4faa' : enemyPalette.secondary;
    const beltColor = variant === 'player' ? '#facc15' : enemyPalette.belt;

    // Apply hit flash
    if (isHit) {
      this.ctx.globalAlpha = 0.6;
    }

    // Shadow
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    this.ctx.fillRect(x + 1, this.groundY - 2, width - 2, 5);

    // Outline + body
    this.ctx.fillStyle = '#121212';
    this.ctx.fillRect(x - 1, y - 9, width + 2, height + 18);

    this.ctx.fillStyle = teamPrimary;
    this.ctx.fillRect(x, y, width, height);

    // Armor shade band
    this.ctx.fillStyle = teamSecondary;
    this.ctx.fillRect(x, y + 8, width, 8);
    this.ctx.fillRect(x + 3, y + 20, width - 6, 5);

    // Head
    this.ctx.fillStyle = '#f6c08d';
    this.ctx.fillRect(x + 4, y - 8, 16, 12);
    this.ctx.fillStyle = '#2b1e1a';
    this.ctx.fillRect(x + 4, y - 8, 16, 3);

    // Eyes + visor
    this.ctx.fillStyle = '#0f172a';
    if (facing === 'right') {
      this.ctx.fillRect(x + 8, y - 4, 3, 2);
      this.ctx.fillRect(x + 14, y - 4, 3, 2);
      this.ctx.fillRect(x + 17, y + 2, 3, 2);
    } else {
      this.ctx.fillRect(x + 6, y - 4, 3, 2);
      this.ctx.fillRect(x + 12, y - 4, 3, 2);
      this.ctx.fillRect(x + 4, y + 2, 3, 2);
    }

    // Arms and gloves
    const armY = y + 6 + Math.floor(Math.sin((this.frame + x) * 0.18) * 1.5);
    this.ctx.fillStyle = '#f6c08d';
    this.ctx.fillRect(x - 4, armY, 4, 9);
    this.ctx.fillRect(x + width, armY, 4, 9);
    this.ctx.fillStyle = '#111827';
    this.ctx.fillRect(x - 4, armY + 7, 4, 2);
    this.ctx.fillRect(x + width, armY + 7, 4, 2);

    // Sword swing animation during melee attacks
    if (character.meleeSwingTime > 0) {
      const swingDuration = 10;
      const swingProgress = 1 - character.meleeSwingTime / swingDuration;
      const baseAngle = -1.2 + swingProgress * 2.0;
      const swingAngle = facing === 'right' ? baseAngle : Math.PI - baseAngle;
      const handX = facing === 'right' ? x + width + 2 : x - 2;
      const handY = armY + 2;

      this.ctx.save();
      this.ctx.translate(handX, handY);
      this.ctx.rotate(swingAngle);

      // Trail
      this.ctx.globalAlpha = 0.25 + swingProgress * 0.25;
      this.ctx.fillStyle = '#fde68a';
      this.ctx.fillRect(0, -3, 22, 6);

      // Blade
      this.ctx.globalAlpha = 1;
      this.ctx.fillStyle = '#e2e8f0';
      this.ctx.fillRect(0, -2, 18, 4);
      this.ctx.fillStyle = '#ffffff';
      this.ctx.fillRect(2, -1, 12, 2);

      // Guard + handle
      this.ctx.fillStyle = '#fbbf24';
      this.ctx.fillRect(-2, -4, 3, 8);
      this.ctx.fillStyle = '#7c2d12';
      this.ctx.fillRect(-4, -1, 2, 2);
      this.ctx.restore();
    }

    // Belt
    this.ctx.fillStyle = beltColor;
    this.ctx.fillRect(x + 2, y + 16, width - 4, 3);

    // Legs and boots
    this.ctx.fillStyle = teamSecondary;
    this.ctx.fillRect(x + 4, y + height, 6, 8);
    this.ctx.fillRect(x + 14, y + height, 6, 8);
    this.ctx.fillStyle = '#111827';
    this.ctx.fillRect(x + 3, y + height + 7, 7, 2);
    this.ctx.fillRect(x + 14, y + height + 7, 7, 2);

    this.ctx.globalAlpha = 1;
  }

  drawProjectile(projectile: Projectile) {
    const glowColor = projectile.owner === 'player' ? '#facc15' : '#f87171';
    const coreColor = projectile.owner === 'player' ? '#fef08a' : '#fecaca';
    const trailDirection = projectile.vx >= 0 ? -1 : 1;

    // Trail
    this.ctx.fillStyle = `${glowColor}66`;
    this.ctx.fillRect(
      projectile.x + trailDirection * 10,
      projectile.y + 1,
      Math.abs(trailDirection * 10),
      projectile.height - 2,
    );

    // Glow
    this.ctx.fillStyle = `${glowColor}55`;
    this.ctx.fillRect(projectile.x - 2, projectile.y - 2, projectile.width + 4, projectile.height + 4);

    // Core
    this.ctx.fillStyle = coreColor;
    this.ctx.fillRect(projectile.x, projectile.y, projectile.width, projectile.height);
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(projectile.x + 2, projectile.y + 2, projectile.width - 4, projectile.height - 4);

    this.ctx.strokeStyle = glowColor;
    this.ctx.lineWidth = 1.5;
    this.ctx.strokeRect(projectile.x - 1, projectile.y - 1, projectile.width + 2, projectile.height + 2);

    // Spark
    this.ctx.globalAlpha = 0.8;
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(projectile.x + 3, projectile.y - 3, 1, 2);
    this.ctx.globalAlpha = 1;
  }

  drawHealthBar(x: number, y: number, health: number, maxHealth: number, label: string) {
    const barWidth = 140;
    const barHeight = 12;
    const healthPercent = Math.max(0, Math.min(1, health / maxHealth));

    // Frame
    this.ctx.fillStyle = '#0f172a';
    this.ctx.fillRect(x - 2, y - 2, barWidth + 4, barHeight + 4);

    // Background
    this.ctx.fillStyle = '#1f2937';
    this.ctx.fillRect(x, y, barWidth, barHeight);

    // Health bar
    if (healthPercent > 0.3) {
      this.ctx.fillStyle = '#22c55e';
    } else if (healthPercent > 0.15) {
      this.ctx.fillStyle = '#eab308';
    } else {
      this.ctx.fillStyle = '#ef4444';
    }
    this.ctx.fillRect(x, y, barWidth * healthPercent, barHeight);

    // Segment lines
    this.ctx.strokeStyle = 'rgba(15, 23, 42, 0.7)';
    this.ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      const segmentX = x + (barWidth / 10) * i;
      this.ctx.beginPath();
      this.ctx.moveTo(segmentX, y);
      this.ctx.lineTo(segmentX, y + barHeight);
      this.ctx.stroke();
    }

    // Label + value
    this.ctx.fillStyle = '#ffffff';
    this.ctx.font = 'bold 11px monospace';
    this.ctx.fillText(label, x, y - 5);
    this.ctx.fillStyle = '#cbd5e1';
    this.ctx.font = 'bold 10px monospace';
    this.ctx.fillText(`${Math.ceil(health)}/${maxHealth}`, x + barWidth - 50, y - 5);
  }

  drawGameOver(winner: 'player' | 'enemy' | null) {
    // Semi-transparent overlay
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, this.worldWidth, this.worldHeight);

    // Panel
    this.ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    this.ctx.fillRect(190, 95, 420, 250);
    this.ctx.strokeStyle = '#38bdf8';
    this.ctx.lineWidth = 3;
    this.ctx.strokeRect(190, 95, 420, 250);

    // Game Over text
    this.ctx.fillStyle = '#f8fafc';
    this.ctx.font = 'bold 52px monospace';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('GAME OVER', 400, 165);

    // Winner text
    this.ctx.font = 'bold 34px monospace';
    const winnerText = winner === 'player' ? 'YOU WIN!' : 'YOU LOSE!';
    this.ctx.fillStyle = winner === 'player' ? '#22c55e' : '#ef4444';
    this.ctx.fillText(winnerText, 400, 235);

    // Restart prompt
    this.ctx.fillStyle = '#e2e8f0';
    this.ctx.font = 'bold 18px monospace';
    this.ctx.fillText('PRESS R TO RESTART', 400, 295);

    this.ctx.textAlign = 'left';
  }

  drawControls() {
    this.ctx.fillStyle = 'rgba(2, 6, 23, 0.65)';
    this.ctx.fillRect(10, 10, 190, 96);
    this.ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    this.ctx.lineWidth = 1;
    this.ctx.strokeRect(10, 10, 190, 96);

    this.ctx.fillStyle = '#e2e8f0';
    this.ctx.font = 'bold 11px monospace';
    this.ctx.fillText('Controls:', 20, 25);
    this.ctx.font = '10px monospace';
    this.ctx.fillText('← → : Move', 20, 40);
    this.ctx.fillText('SPACE : Jump', 20, 53);
    this.ctx.fillText('Z : Melee Attack', 20, 66);
    this.ctx.fillText('X : Projectile', 20, 79);
    this.ctx.fillText('R : Restart | P : Pause', 20, 92);
  }
}
