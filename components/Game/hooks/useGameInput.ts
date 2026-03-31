import { useState, useEffect } from 'react';
import type { ControlMapping } from './useControlSettings';

export interface InputState {
  moveLeft: boolean;
  moveRight: boolean;
  jump: boolean;
  meleeAttack: boolean;
  projectileAttack: boolean;
  restart: boolean;
  pause: boolean;
}

const DEFAULT_CONTROLS: ControlMapping = {
  moveLeft: 'arrowleft',
  moveRight: 'arrowright',
  jump: ' ',
  meleeAttack: 'z',
  projectileAttack: 'x',
  restart: 'r',
  pause: 'p',
};

export function useGameInput(customControls?: ControlMapping) {
  const controls = customControls || DEFAULT_CONTROLS;
  const [input, setInput] = useState<InputState>({
    moveLeft: false,
    moveRight: false,
    jump: false,
    meleeAttack: false,
    projectileAttack: false,
    restart: false,
    pause: false,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      setInput((prev) => {
        const newInput = { ...prev };

        if (key === controls.moveLeft) newInput.moveLeft = true;
        if (key === controls.moveRight) newInput.moveRight = true;
        if (key === controls.jump) {
          e.preventDefault();
          newInput.jump = true;
        }
        if (key === controls.meleeAttack) newInput.meleeAttack = true;
        if (key === controls.projectileAttack) newInput.projectileAttack = true;
        if (key === controls.restart) newInput.restart = true;
        if (key === controls.pause) newInput.pause = true;

        return newInput;
      });
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      setInput((prev) => {
        const newInput = { ...prev };

        if (key === controls.moveLeft) newInput.moveLeft = false;
        if (key === controls.moveRight) newInput.moveRight = false;
        if (key === controls.jump) newInput.jump = false;
        if (key === controls.meleeAttack) newInput.meleeAttack = false;
        if (key === controls.projectileAttack) newInput.projectileAttack = false;
        if (key === controls.restart) newInput.restart = false;
        if (key === controls.pause) newInput.pause = false;

        return newInput;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [controls]);

  return input;
}
