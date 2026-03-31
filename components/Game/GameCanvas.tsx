'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Player } from './classes/Player';
import { Enemy } from './classes/Enemy';
import { Projectile } from './classes/Projectile';
import { PixelArtRenderer } from './rendering/PixelArtRenderer';
import { useGameInput } from './hooks/useGameInput';
import { GameState } from './types/game';
import type { ControlMapping } from './hooks/useControlSettings';
import type { MapTheme } from './types/map';

interface GameCanvasProps {
  onBackToMenu?: () => void;
  customControls?: ControlMapping;
  mapTheme?: MapTheme;
}

export default function GameCanvas({ onBackToMenu, customControls, mapTheme = 'retro' }: GameCanvasProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const input = useGameInput(customControls);
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: true,
    gameOver: false,
    winner: null,
  });
  const [isPaused, setIsPaused] = useState(false);

  // Game entities (stored in refs to persist across renders)
  const playerRef = useRef<Player | null>(null);
  const enemyRef = useRef<Enemy | null>(null);
  const projectilesRef = useRef<Projectile[]>([]);
  const rendererRef = useRef<PixelArtRenderer | null>(null);
  const pausedRef = useRef(false);
  const prevPauseInputRef = useRef(false);
  const frameCountRef = useRef(0);

  const setPausedState = (paused: boolean) => {
    pausedRef.current = paused;
    setIsPaused(paused);
  };

  const initGame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    playerRef.current = new Player(100, 418, 450);
    enemyRef.current = new Enemy(600, 418, 450);
    projectilesRef.current = [];
    rendererRef.current = new PixelArtRenderer(ctx);
    setPausedState(false);
    prevPauseInputRef.current = false;
    frameCountRef.current = 0;

    setGameState({
      isPlaying: true,
      gameOver: false,
      winner: null,
    });
  };

  useEffect(() => {
    initGame();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const gameLoop = () => {
      const player = playerRef.current;
      const enemy = enemyRef.current;
      const renderer = rendererRef.current;

      if (!player || !enemy || !renderer) {
        animationFrameId = requestAnimationFrame(gameLoop);
        return;
      }

      // Handle pause toggle on key press (not key hold)
      if (input.pause && !prevPauseInputRef.current && gameState.isPlaying) {
        setPausedState(!pausedRef.current);
      }
      prevPauseInputRef.current = input.pause;

      // Handle restart
      if (input.restart) {
        initGame();
        animationFrameId = requestAnimationFrame(gameLoop);
        return;
      }

      if (!pausedRef.current && gameState.isPlaying) {
        frameCountRef.current++;

        // Handle player input
        if (input.moveLeft) player.moveLeft();
        else if (input.moveRight) player.moveRight();
        else player.moveStop();

        if (input.jump) player.jump();

        // Player attacks
        if (input.meleeAttack && player.meleeAttack()) {
          // Melee attack hit detection
          const meleeRange = 40;
          const distance = Math.abs(enemy.x - player.x);
          if (distance < meleeRange && Math.abs(player.y - enemy.y) < 50) {
            enemy.takeDamage(25);
          }
        }

        if (input.projectileAttack && player.projectileAttack()) {
          const speed = player.facing === 'right' ? 8 : -8;
          const startX = player.facing === 'right' ? player.x + player.width : player.x;
          const projectile = new Projectile(startX, player.y + 12, speed, 0, 'player');
          projectilesRef.current.push(projectile);
        }

        // Enemy AI
        enemy.updateAI(player);

        // Enemy attacks
        if (frameCountRef.current % 60 === 0) {
          // Check if enemy can do melee
          const meleeRange = 40;
          const distance = Math.abs(enemy.x - player.x);
          if (distance < meleeRange && Math.abs(player.y - enemy.y) < 50) {
            if (enemy.meleeAttack()) {
              player.takeDamage(15);
            }
          }

          // Enemy projectile attack
          if (enemy.projectileAttack()) {
            const speed = enemy.facing === 'right' ? 8 : -8;
            const startX = enemy.facing === 'right' ? enemy.x + enemy.width : enemy.x;
            const projectile = new Projectile(startX, enemy.y + 12, speed, 0, 'enemy');
            projectilesRef.current.push(projectile);
          }
        }

        // Update entities
        player.update(1 / 60);
        enemy.update(1 / 60);

        // Update projectiles and check collisions
        for (let i = projectilesRef.current.length - 1; i >= 0; i--) {
          const projectile = projectilesRef.current[i];
          projectile.update();

          // Check collision with player
          if (projectile.owner === 'enemy' && projectile.isCollidingWith(player.x, player.y, player.width, player.height)) {
            player.takeDamage(projectile.damage);
            projectilesRef.current.splice(i, 1);
            continue;
          }

          // Check collision with enemy
          if (projectile.owner === 'player' && projectile.isCollidingWith(enemy.x, enemy.y, enemy.width, enemy.height)) {
            enemy.takeDamage(projectile.damage);
            projectilesRef.current.splice(i, 1);
            continue;
          }

          // Remove dead projectiles
          if (!projectile.isAlive()) {
            projectilesRef.current.splice(i, 1);
          }
        }

        // Check game over
        if (!player.isAlive()) {
          setGameState({
            isPlaying: false,
            gameOver: true,
            winner: 'enemy',
          });
        } else if (!enemy.isAlive()) {
          setGameState({
            isPlaying: false,
            gameOver: true,
            winner: 'player',
          });
        }
      }

      // Rendering
      renderer.drawBackground(mapTheme);
      renderer.drawCharacter(player, player.hitFlashTime > 0, 'player', mapTheme);
      renderer.drawCharacter(enemy, enemy.hitFlashTime > 0, 'enemy', mapTheme);

      for (const projectile of projectilesRef.current) {
        renderer.drawProjectile(projectile);
      }

      // HUD
      renderer.drawHealthBar(20, 20, player.health, player.maxHealth, 'Player');
      renderer.drawHealthBar(660, 20, enemy.health, enemy.maxHealth, 'Enemy');

      if (gameState.gameOver) {
        renderer.drawGameOver(gameState.winner);
      }

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [input, gameState, mapTheme]);

  return (
    <div className="relative w-dvw h-dvh bg-gray-900 overflow-hidden">
      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        className="absolute inset-0 w-full h-full"
        style={{ imageRendering: 'pixelated' }}
      />

      {gameState.isPlaying && !isPaused && (
        <div className="absolute inset-0 z-20 pointer-events-none">
          <button
            onClick={() => setPausedState(true)}
            className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-4 py-2 bg-yellow-400 text-black font-bold text-sm hover:bg-yellow-300 active:bg-yellow-500 transition-colors border-2 border-yellow-500 shadow-lg"
            style={{ left: '50%', top: '5.2%' }}
          >
            ⏸ PAUSE
          </button>
        </div>
      )}

      {isPaused && gameState.isPlaying && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/70">
          <div className="w-full max-w-sm border-4 border-cyan-400 bg-slate-900/95 p-6 text-center">
            <h2 className="mb-6 text-3xl font-black text-cyan-300">PAUSED</h2>
            <div className="space-y-3">
              <button
                onClick={() => setPausedState(false)}
                className="w-full py-3 bg-cyan-400 text-black font-bold hover:bg-cyan-300 active:bg-cyan-500 border-2 border-cyan-500 transition-colors"
              >
                RESUME
              </button>
              {onBackToMenu && (
                <button
                  onClick={onBackToMenu}
                  className="w-full py-3 bg-red-600 text-white font-bold hover:bg-red-500 active:bg-red-700 border-2 border-red-700 transition-colors"
                >
                  QUIT
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {gameState.gameOver && onBackToMenu && (
        <div className="absolute inset-0 z-30 pointer-events-none">
          <div className="absolute left-1/2 bottom-[16%] -translate-x-1/2 pointer-events-auto">
            <button
              onClick={onBackToMenu}
              className="px-8 py-3 bg-red-600 text-white font-bold text-lg hover:bg-red-500 active:bg-red-700 transition-colors border-2 border-red-700"
            >
              HOME
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
